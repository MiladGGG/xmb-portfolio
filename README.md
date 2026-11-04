# Portfolio

A personal site laid out like a cross media bar: columns across, items down the open column.

Replace this paragraph with a short description of you and the work.

## Run it

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

```bash
npm run lint
npm run build
```

## Fill in the content

Menu copy, links, and optional background colors live in [`content/items.ts`](content/items.ts). Column order is assembled in [`content/site.ts`](content/site.ts).

Drop images on the paths already set as `image` (under `public/placeholders/`), or point `image` somewhere else. `href` is what Enter and the preview’s Open link use. A row with no `color` keeps the background black.

## Where the interface lives

| Path | What it is |
| --- | --- |
| `components/xmb/XmbShell.tsx` | Selection, keyboard, scroll, swipe, URL |
| `components/xmb/Column.tsx` | One column and its rows |
| `app/globals.css` | Motion and layout of the cross |
| `components/xmb/PreviewShape.tsx` | The placeholder 3D object |
| `components/xmb/DetailPanel.tsx` | The preview that appears after a short pause |

How those pieces fit together is written up in [`docs/implementation.md`](docs/implementation.md).

## Contact

- Site: 
- Email: 
- GitHub: 
