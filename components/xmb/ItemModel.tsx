"use client"

import { Component, Suspense, useEffect, useMemo, useRef, type ReactNode } from "react"
import { useFrame, useLoader } from "@react-three/fiber"
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js"
import { OBJLoader } from "three/addons/loaders/OBJLoader.js"
import type { Group } from "three"
import * as THREE from "three"
import type { ModelDef, ModelIdle } from "@/content/models"

const pointer = { x: 0, y: 0 }
let watchingPointer = false

function watchPointer() {
  if (watchingPointer || typeof window === "undefined") return
  watchingPointer = true
  window.addEventListener("pointermove", (event) => {
    pointer.x = (event.clientX / window.innerWidth) * 2 - 1
    pointer.y = ((event.clientY / window.innerHeight) * 2 - 1)
  })
}

function IdleGroup({ idle, children }: { idle: ModelIdle; children: ReactNode }) {
  const ref = useRef<Group>(null)
  const elapsed = useRef(0)

  useEffect(() => {
    if (idle === "look") watchPointer()
  }, [idle])

  useFrame((_, delta) => {
    const group = ref.current
    if (!group) return
    elapsed.current += delta

    if (idle === "orbit") {
      group.rotation.y += delta * 0.7
      group.rotation.x += delta * 0.18
      return
    }
    if (idle === "spin") {
      group.rotation.y += delta * 0.4
      return
    }
    if (idle === "bounce") {
      group.position.y = Math.sin(elapsed.current * 3) * 0.12
      return
    }
    if (idle === "breathe") {
      const scale = 1 + Math.sin(elapsed.current * 2.2) * 0.08
      group.scale.setScalar(scale)
      group.rotation.x = 0.28
      return
    }
    if (idle === "sway") {
      group.rotation.z = Math.sin(elapsed.current * 1.3) * 0.4
      group.rotation.y = Math.sin(elapsed.current * 0.6) * 0.25
      return
    }
    if (idle === "drift") {
      const t = elapsed.current
      group.position.x = Math.sin(t * 0.7) * 0.22
      group.position.y = Math.sin(t * 1.4) * 0.12
      group.rotation.x = 0.28
      group.rotation.y += delta * 0.25
      return
    }

    const targetY = -0.3 + pointer.x * 0.7
    const targetX = pointer.y * 0.4
    group.rotation.y += (targetY - group.rotation.y) * 0.12
    group.rotation.x += (targetX - group.rotation.x) * 0.12
  })

  return <group ref={ref}>{children}</group>
}

function BoxShape({ color, scale }: { color: string; scale: number }) {
  return (
    <group scale={scale}>
      <mesh>
        <boxGeometry args={[1.05, 1.05, 1.05]} />
        <meshStandardMaterial color={color} metalness={0.25} roughness={0.32} />
      </mesh>
    </group>
  )
}

function ObjShape({ url, color, scale }: { url: string; color: string; scale: number }) {
  const source = useLoader(OBJLoader, url)
  const object = useMemo(
    () =>
      cachedFit(`${url}@${scale}@${color}`, () => {
        const clone = fit(source, scale)
        clone.traverse((child) => {
          if (child instanceof THREE.Mesh) {
            child.material = new THREE.MeshStandardMaterial({
              color,
              metalness: 0.25,
              roughness: 0.32,
            })
          }
        })
        return clone
      }),
    [source, color, scale, url],
  )

  return <primitive object={object} />
}

const fittedCache = new Map<string, THREE.Object3D>()

function cachedFit(key: string, build: () => THREE.Object3D) {
  const existing = fittedCache.get(key)
  if (existing) return existing
  const next = build()
  fittedCache.set(key, next)
  return next
}

function fit(scene: THREE.Object3D, scale = 1) {
  const clone = scene.clone(true)
  const wrapper = new THREE.Group()
  wrapper.add(clone)
  wrapper.updateMatrixWorld(true)
  const box = new THREE.Box3().setFromObject(wrapper)
  const size = box.getSize(new THREE.Vector3())
  const center = box.getCenter(new THREE.Vector3())
  const maxDim = Math.max(size.x, size.y, size.z) || 1
  const fitted = (1.4 * scale) / maxDim
  wrapper.scale.setScalar(fitted)
  wrapper.position.copy(center).multiplyScalar(-fitted)
  return wrapper
}

function showSolid(root: THREE.Object3D) {
  root.traverse((child) => {
    if (!(child instanceof THREE.Mesh)) return
    const materials = Array.isArray(child.material) ? child.material : [child.material]
    for (const material of materials) {
      material.transparent = false
      material.opacity = 1
      material.depthWrite = true
    }
  })
}

function meshClick(onClick?: () => void) {
  if (!onClick) return {}
  return {
    onClick: (event: { stopPropagation: () => void }) => {
      event.stopPropagation()
      onClick()
    },
    onPointerOver: (event: { stopPropagation: () => void }) => {
      event.stopPropagation()
      document.body.style.cursor = "pointer"
    },
    onPointerOut: () => {
      document.body.style.cursor = ""
    },
  }
}

function GltfShape({ url, scale, onClick }: { url: string; scale: number; onClick?: () => void }) {
  const gltf = useLoader(GLTFLoader, url)
  const object = useMemo(
    () =>
      cachedFit(`${url}@${scale}`, () => {
        const fitted = fit(gltf.scene, scale)
        showSolid(fitted)
        return fitted
      }),
    [gltf, scale, url],
  )
  useEffect(() => () => {
    document.body.style.cursor = ""
  }, [])
  return <primitive object={object} {...meshClick(onClick)} />
}

function isGltf(url: string) {
  return /\.glb$|\.gltf$/i.test(url)
}

function ModelBody({ model }: { model: ModelDef }) {
  const color = model.color ?? "#d0d0d0"
  const scale = model.scale ?? 1
  if (model.src && isGltf(model.src)) return <GltfShape url={model.src} scale={scale} onClick={model.onClick} />
  if (model.src) return <ObjShape url={model.src} color={color} scale={scale} />
  return <BoxShape color={color} scale={scale} />
}

class ModelBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  render() {
    if (this.state.failed) return null
    return this.props.children
  }
}

function ModelReady({ onReady }: { onReady?: () => void }) {
  useEffect(() => {
    onReady?.()
  }, [onReady])
  return null
}

export function ItemModel({ model, onReady }: { model?: ModelDef; onReady?: () => void }) {
  if (!model) return null

  return (
    <ModelBoundary key={`${model.id}:${model.src ?? model.shape ?? ""}`}>
      <Suspense fallback={null}>
        <IdleGroup idle={model.idle}>
          <ModelBody model={model} />
        </IdleGroup>
        <ModelReady onReady={onReady} />
      </Suspense>
    </ModelBoundary>
  )
}
