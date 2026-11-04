"use client"

import { Component, Suspense, useEffect, useMemo, useRef, type ReactNode } from "react"
import { useFrame, useLoader } from "@react-three/fiber"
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
    pointer.y = -((event.clientY / window.innerHeight) * 2 - 1)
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
      group.rotation.y += delta * 1.2
      return
    }
    if (idle === "bounce") {
      group.position.y = Math.sin(elapsed.current * 3) * 0.12
      return
    }

    const targetY = pointer.x * 0.7
    const targetX = pointer.y * 0.4
    group.rotation.y += (targetY - group.rotation.y) * 0.12
    group.rotation.x += (targetX - group.rotation.x) * 0.12
  })

  return <group ref={ref}>{children}</group>
}

function BoxShape({ color }: { color: string }) {
  return (
    <mesh>
      <boxGeometry args={[1.05, 1.05, 1.05]} />
      <meshStandardMaterial color={color} metalness={0.25} roughness={0.32} />
    </mesh>
  )
}

function ObjShape({ url, color }: { url: string; color: string }) {
  const source = useLoader(OBJLoader, url)
  const object = useMemo(() => {
    const clone = fit(source)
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
  }, [source, color])

  return <primitive object={object} />
}

function fit(scene: THREE.Object3D) {
  const clone = scene.clone(true)
  clone.updateMatrixWorld(true)
  const box = new THREE.Box3().setFromObject(clone)
  const size = box.getSize(new THREE.Vector3())
  const center = box.getCenter(new THREE.Vector3())
  const maxDim = Math.max(size.x, size.y, size.z) || 1
  clone.position.sub(center)
  clone.scale.multiplyScalar(1.4 / maxDim)
  return clone
}

function ModelBody({ model }: { model: ModelDef }) {
  const color = model.color ?? "#d0d0d0"
  if (model.src) return <ObjShape url={model.src} color={color} />
  return <BoxShape color={color} />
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

export function ItemModel({ model }: { model?: ModelDef }) {
  if (!model) return null

  return (
    <ModelBoundary key={`${model.id}:${model.src ?? model.shape ?? ""}`}>
      <Suspense fallback={null}>
        <IdleGroup idle={model.idle}>
          <ModelBody model={model} />
        </IdleGroup>
      </Suspense>
    </ModelBoundary>
  )
}
