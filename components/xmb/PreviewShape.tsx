"use client"

import { useEffect } from "react"
import { Canvas, useThree } from "@react-three/fiber"
import * as THREE from "three"
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js"
import { FramePace } from "@/components/xmb/FramePace"
import { ItemModel } from "@/components/xmb/ItemModel"
import { useUiHidden } from "@/components/xmb/ui-hidden"
import type { ModelDef } from "@/content/models"
import { useSettings } from "@/content/settings"

const NORMAL_DPR = 1
const SLOW_DPR = 0.4

type PreviewShapeProps = {
  model?: ModelDef
  onReady?: () => void
}

function setEnvironment(scene: THREE.Scene, environment: THREE.Texture | null, intensity: number) {
  scene.environment = environment
  scene.environmentIntensity = intensity
}

function SceneLights() {
  const gl = useThree((state) => state.gl)
  const scene = useThree((state) => state.scene)

  useEffect(() => {
    const room = new RoomEnvironment()
    const pmrem = new THREE.PMREMGenerator(gl)
    const environment = pmrem.fromScene(room, 0.04).texture
    setEnvironment(scene, environment, 0.25)
    pmrem.dispose()
    room.dispose()

    return () => {
      environment.dispose()
      if (scene.environment === environment) setEnvironment(scene, null, 0)
    }
  }, [gl, scene])

  return <ambientLight intensity={3} />
}

export function PreviewShape({ model, onReady }: PreviewShapeProps) {
  const { slow } = useSettings()
  const uiHidden = useUiHidden()
  const running = Boolean(model)

  return (
    <Canvas
      className="h-full w-full"
      camera={{ position: [0, 0, 3.4], fov: 38 }}
      dpr={slow ? SLOW_DPR : NORMAL_DPR}
      frameloop={running && !slow && !uiHidden ? "always" : "demand"}
      gl={{ alpha: true, antialias: !slow, powerPreference: "high-performance" }}
      onCreated={({ gl }) => {
        gl.setClearColor(0x000000, 0)
        gl.toneMapping = THREE.ACESFilmicToneMapping
      }}
    >
      {running && slow ? <FramePace /> : null}
      <SceneLights />
      <ItemModel model={model} onReady={onReady} />
    </Canvas>
  )
}
