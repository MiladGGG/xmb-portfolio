"use client"

import { Component, useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from "react"
import { Canvas, useFrame } from "@react-three/fiber"
import * as THREE from "three"

const vertexShader = /* glsl */ `
  uniform float uTime;
  varying float vPhase;
  varying vec2 vUv;

  float phaseOf(vec2 p, float time) {
    float phase = sin(p.x * 0.46 + time * 0.4);
    phase += sin(p.x * 1.02 - time * 0.24 + 0.7) * 0.38;
    return phase;
  }

  void main() {
    vec3 transformed = position;
    float phase = phaseOf(transformed.xy, uTime);
    float nearness = 1.0 - smoothstep(-9.0, 5.0, transformed.y);
    transformed.z += phase * mix(0.08, 0.62, pow(max(nearness, 0.0), 0.85));
    vPhase = phase;
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(transformed, 1.0);
  }
`

const fragmentShader = /* glsl */ `
  varying float vPhase;
  varying vec2 vUv;

  void main() {
    float depth = vUv.y;
    float rows = mix(3.0, 26.0, pow(depth, 1.25));
    float stripe = fract(depth * rows + vPhase * 0.42);
    float body = smoothstep(0.08, 0.82, stripe);
    float line = smoothstep(0.78, 0.99, stripe);
    vec3 deep = vec3(0.0, 0.045, 0.18);
    vec3 mid = vec3(0.07, 0.32, 0.92);
    vec3 hot = vec3(0.82, 0.93, 1.0);
    vec3 color = mix(deep, mid, body);
    color = mix(color, hot, line);

    float horizon = 1.0 - smoothstep(0.34, 0.9, depth);
    float front = smoothstep(0.0, 0.06, depth);
    float side = smoothstep(0.0, 0.05, vUv.x) * (1.0 - smoothstep(0.95, 1.0, vUv.x));
    float alpha = horizon * front * side * (0.28 + body * 0.55 + line * 0.9);
    gl_FragColor = vec4(color, alpha);
  }
`

function supportsWebGL() {
  try {
    const canvas = document.createElement("canvas")
    return Boolean(canvas.getContext("webgl2") || canvas.getContext("webgl"))
  } catch {
    return false
  }
}

const waveClock = { value: 2.6 }

function tickWave(delta: number) {
  waveClock.value += delta
}

function WaveMesh({ reduced }: { reduced: boolean }) {
  const running = useRef(true)
  const [uniforms] = useState(() => ({ uTime: waveClock }))

  useEffect(() => {
    const onChange = () => {
      running.current = document.visibilityState === "visible"
    }
    document.addEventListener("visibilitychange", onChange)
    return () => document.removeEventListener("visibilitychange", onChange)
  }, [])

  useFrame((_, delta) => {
    if (reduced || !running.current) return
    tickWave(delta)
  })

  return (
    <mesh rotation={[-Math.PI / 2.05, 0, 0]} position={[0, -0.22, -0.2]}>
      <planeGeometry args={[24, 18, 280, 180]} />
      <shaderMaterial
        transparent
        depthWrite={false}
        blending={THREE.NormalBlending}
        side={THREE.DoubleSide}
        uniforms={uniforms}
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
      />
    </mesh>
  )
}

function CameraRig() {
  const framed = useRef(false)
  useFrame(({ camera }) => {
    if (framed.current) return
    camera.lookAt(0, 0.05, -2.2)
    framed.current = true
  })
  return null
}

class WaveBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  render() {
    if (this.state.failed) return null
    return this.props.children
  }
}

function subscribeWebGL() {
  return () => {}
}

export function WaveBackground({
  reduced,
  entered,
}: {
  reduced: boolean
  entered: boolean
}) {
  const webgl = useSyncExternalStore(subscribeWebGL, supportsWebGL, () => false)

  return (
    <div className={`wave-boot absolute inset-0 ${entered ? "is-in" : ""}`} aria-hidden="true">
      {webgl ? (
        <WaveBoundary>
          <Canvas
            className="h-full w-full"
            dpr={[1, 1.6]}
            camera={{ position: [0, 1.15, 2.15], fov: 46 }}
            gl={{
              alpha: true,
              antialias: true,
              powerPreference: "high-performance",
            }}
            frameloop={reduced ? "demand" : "always"}
            onCreated={({ gl }) => {
              gl.setClearColor(0x000000, 0)
              gl.toneMapping = THREE.NoToneMapping
            }}
          >
            <CameraRig />
            <WaveMesh reduced={reduced} />
          </Canvas>
        </WaveBoundary>
      ) : null}
    </div>
  )
}
