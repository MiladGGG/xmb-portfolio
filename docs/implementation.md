# How the interface is built

This is a reading guide for the parts that are easy to lose track of. The app is a normal Next.js client component. The cross itself is two numbers and some CSS transforms.

Selection lives in `components/xmb/XmbShell.tsx`:

- `columnIndex` is which column is open.
- `itemIndex` is which row is selected inside that column.

Changing either number is the whole navigation model. CSS animates the result. Keyboard, wheel, click, and swipe all call the same two functions, `focusColumn` and `focusItem`.

## Moving the columns

All four columns are always in the DOM, in one flex row: `.xmb-main` in `app/globals.css`. Each column is a fixed width, `PITCH` (156px), set inline in `XmbShell` and passed into `Column` as `pitch`.

The row is shifted so the open column sits on a fixed anchor, `28vw` on a wide window and `22vw` on a narrow one:

```tsx
transform: `translateX(calc(${anchor} - ${columnIndex * PITCH}px - ${PITCH / 2}px))`
```

`columnIndex * PITCH` walks left by one column width per step. Subtracting half a pitch puts the anchor on the center of that column rather than its left edge. `.xmb-main` has `transition: transform 300ms`, so the row eases to the new position. You never move the columns individually.

Inactive columns are still there, just quiet. In CSS:

- `.xmb-icon` is scaled to `0.8` and faded. `.xmb-title.active .xmb-icon` restores it.
- The column title (`.titletext`) is `display: none` unless the column is `.active`.
- `.xmb-contents` is `opacity: 0` and `pointer-events: none` unless the column is active, then it fades in over 200ms.

So “opening” a column is a class, not a mount. The list was already rendered. It just becomes visible and clickable.

## Moving the rows

Inside the active column, `Column.tsx` keeps every row in `.xmb-list` and shifts the whole list:

```tsx
transform: `translateY(${-itemIndex * SLOT}px)`
```

`SLOT` is 122px, and each row is that tall. Selecting the next row moves the list up by one slot, so the selected row stays put under the column title and the others slide past it. `.xmb-list` transitions that transform over 250ms.

Rows above the selection would otherwise slide up into the icon. They get the class `is-above` when `index < itemIndex`, and CSS pulls them further up:

```css
.xmb-item.is-above {
  transform: translateY(-148px);
}
```

148px is enough to clear the icon (86px) and the title. They stay fully visible and stack above the column instead of fading out. `.xmb-contents` has `z-index: 2`, so those rows paint over the icon while they travel.

The selected row is `is-selected`: the icon mark scales to 1, the label grows, the summary fades in, and the label runs the `xmb-glow` text-shadow animation.

Each column remembers its own row. `positions` is an array of indexes, one per column, mirrored in a ref called `memory`. `focusColumn` saves the current row, restores the next column’s saved row, and updates both the ref and React state. Inactive columns are rendered with their saved `itemIndex`, so coming back does not replay the vertical slide from the top.

## Input

`focusColumn` and `focusItem` ignore out-of-range indexes and no-ops, then update the refs before React state. The window listeners read the refs, so a second keydown in the same frame still sees the latest index.

- Arrow keys call those functions. Enter calls `activate`, which opens the row’s `href` (`mailto:` navigates, anything else uses `window.open`). Clicking a row or a column icon only moves the selection. It does not open the link.
- The wheel listener accumulates `deltaX` and `deltaY`. Whichever axis is larger wins. Past 40px it steps once, then ignores further events for 180ms so a trackpad flick does not run through the list. `preventDefault` needs `{ passive: false }`.
- A touch swipe uses the same functions. Horizontal if `|dx| > |dy|`, otherwise vertical. The threshold is 42px. The following click is swallowed so the swipe does not also activate the button under the finger.
- Hover grows the mark and the label slightly (`.xmb-item:hover`, `.xmb-icon:hover`) and sets `cursor: pointer`. `pointerenter` calls `navigator.vibrate(8)`, which is a no-op on desktop and a short tick on a phone that supports it.

## The preview

The preview is not tied to the selection directly. An effect in `XmbShell` waits 1 second, then stores the current item in `panel`. If the selection changes first, cleanup clears the timer, so nothing appears. Moving away calls `dismissPreview`, which marks the current panel `leaving`. A second effect removes it after 120ms.

`DetailPanel` splits the two motions:

- Text and image sit in `.xmb-copy`. It starts at `opacity: 0` and, on the next frame, gains `is-in`, so it fades in over 240ms. `is-leaving` fades it out in 90ms. The frame delay matters: a transition only runs if the opacity actually changes after the first paint.
- The 3D object sits in `.xmb-shape`, which runs `xmb-shape-in`: a 620ms ease from `translateX(72vw)` to rest. That slide is independent of the text fade. On leave, the animation pauses and the shape fades out with the copy.

`PreviewShape` is loaded with `next/dynamic` and `ssr: false`. A WebGL canvas does not belong in the server render, and it should not exist until the preview does. Unmounting the panel destroys the canvas.

On a viewport at least 1100px wide the panel is a side column (`top: 22vh`, `right: 4vw`). Narrower than that it docks to the bottom. `useMediaQuery` assumes wide on the server and corrects in `useLayoutEffect`, before paint.

## Three.js

The library on screen is `@react-three/fiber`, which renders a Three.js scene into a `<canvas>` and gives you `useFrame` instead of a hand-written render loop.

`components/xmb/PreviewShape.tsx` is the live one. `Canvas` creates the renderer. The camera sits at `[0, 0, 3.4]` with a 38° field of view, close enough that a unit-sized box fills the panel. `gl={{ alpha: true }}` plus `gl.setClearColor(0x000000, 0)` makes the canvas background transparent, so the page background shows through. `NoToneMapping` leaves the material color alone. Three’s default tone mapping would wash it out.

`Gem` is a `mesh` with a `boxGeometry` of about 1.05 on each side and a `meshStandardMaterial` (`#8eb6ff`, a little metal, not very rough). Standard materials need lights, so there is a dim ambient light and one directional light from the upper right. `useFrame` runs once per displayed frame and adds `delta * 0.7` to `rotation.y` and `delta * 0.18` to `rotation.x`. Using `delta` keeps the spin speed steady if the frame rate changes. The mesh is a ref, and mutating `ref.current.rotation` inside `useFrame` is the normal way to animate. Do not store that rotation in React state or you will re-render the whole tree every frame.

`components/xmb/WaveBackground.tsx` is a second scene and it is not mounted. The page background is the flat `.xmb-backdrop` div. The wave file is still there if you want it back: import `WaveBackground` into `XmbShell` and render it behind the menu.

That scene is a custom shader on a ground plane (`planeGeometry` 24 by 18, rotated to lie flat). The vertex shader moves each vertex’s `z` with two sines of `position.x` and `uTime`, stronger toward the camera. The fragment shader draws horizontal stripes from the UV `y` and the same phase, then fades the far edge. `uTime` is a module-level `{ value: number }` that `tickWave` adds to. It is a uniform, not React state, for the same reason as the cube’s rotation: `useFrame` must not call `setState`. `frameloop="demand"` freezes it under `prefers-reduced-motion`. If the canvas throws, the `WaveBoundary` error boundary renders nothing instead of taking down the page.

## A few other choices worth knowing

**Background color.** The focused item’s optional `color` is applied as `backgroundColor` on `.xmb-backdrop`. CSS transitions that property over 420ms. No color means `#000`.

**The URL does not remount the shell.** `app/[[...slug]]/page.tsx` only chooses the initial column and row. After that, an effect writes the path with `history.replaceState` and sets `document.title`. A Next.js router navigation would render a second shell and replay the startup fade. `pathFor` in `content/site.ts` maps the first About row to `/`, the first row of any other column to `/about`-style `/${columnId}`, and everything else to `/${columnId}/${itemId}`.

**Startup.** `.xmb-menu` begins at `opacity: 0` and transitions to 1 when `entered` adds `.is-in` on the next frame. Same idea as the preview fade: the transition needs a before and after.

**Sound.** `components/xmb/sounds.ts` builds a single `AudioContext` and plays a short sine oscillator for a move and two for a confirm. Mute is a tiny store in `components/xmb/mute.ts`, read with `useSyncExternalStore`, and persisted as `localStorage["xmb-muted"] = "1"`. It is a store rather than `useEffect` plus `setState` because the lint rule rejects setting state synchronously in an effect just to read localStorage.

**Reduced motion.** The bottom of `globals.css` turns off the transitions and the glow, pop, and shape animations when `prefers-reduced-motion: reduce` matches. Selection still changes. It just arrives without the slide.
