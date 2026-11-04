"use client"

import { Canvas } from "@react-three/fiber"
import * as THREE from "three"
import type { ModelDef } from "@/content/models"
import { ItemModel } from "@/components/xmb/ItemModel"

type PreviewShapeProps = {
  model?: ModelDef
}

export function PreviewShape({ model }: PreviewShapeProps) {
  return (
    <Canvas
      className="h-full w-full"
      camera={{ position: [0, 0, 3.4], fov: 38 }}
      gl={{ alpha: true, antialias: true }}
      onCreated={({ gl }) => {
        gl.setClearColor(0x000000, 0)
        gl.toneMapping = THREE.NoToneMapping
      }}
    >
      <ambientLight intensity={0.55} />
      <directionalLight position={[2.5, 3, 4]} intensity={1.6} />
      <ItemModel model={model} />
    </Canvas>
  )
}
