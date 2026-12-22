import { Component, Suspense, useEffect, useRef, useState, type ReactNode } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { PerformanceMonitor } from '@react-three/drei'
import * as THREE from 'three'
import Scene from './Scene'
import NoiseOverlay from '../ui/NoiseOverlay'
import { useStore } from '../store'

// Everything that needs three.js lives behind this file, so the page itself can load without it.

function Backdrop() {
  // 点击空白处收起详情
  const setActive = useStore((s) => s.setActive)
  return (
    <mesh position={[0, 0, -40]} onClick={() => setActive(null)}>
      <planeGeometry args={[600, 300]} />
      <meshBasicMaterial transparent opacity={0} depthWrite={false} />
    </mesh>
  )
}

// Sharp on every screen without melting phones: use the device pixel ratio (up to 2),
// but keep the rendered pixel count under a budget (about 4K on desktop, less on phones).
function pickDpr() {
  if (typeof window === 'undefined') return 1
  const coarse = window.matchMedia?.('(pointer: coarse)').matches
  const budget = coarse ? 3.2e6 : 8.3e6
  const fit = Math.sqrt(budget / Math.max(1, window.innerWidth * window.innerHeight))
  return Math.max(1, Math.min(window.devicePixelRatio || 1, 2, fit))
}

// Mounted next to the model, so it only starts counting once the model and light have loaded.
function FirstFrames({ onReady }: { onReady: () => void }) {
  const n = useRef(0)
  useFrame(() => {
    if (++n.current === 3) onReady()
  })
  return null
}

// If a device cannot run the 3D at all, keep the still picture and the rest of the site.
class Safe extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false }
  static getDerivedStateFromError() {
    return { failed: true }
  }
  render() {
    return this.state.failed ? null : this.props.children
  }
}

export default function Stage({ onReady }: { onReady: () => void }) {
  const [maxDpr, setMaxDpr] = useState(pickDpr)
  const [dpr, setDpr] = useState(pickDpr)
  const [grain, setGrain] = useState(false)
  useEffect(() => {
    const on = () => {
      const m = pickDpr()
      setMaxDpr(m)
      setDpr((d) => Math.min(d, m))
    }
    window.addEventListener('resize', on)
    return () => window.removeEventListener('resize', on)
  }, [])
  return (
    <Safe>
      <div className="scene-bg">
        <Canvas
          shadows={{ type: THREE.PCFShadowMap }}
          dpr={dpr}
          camera={{ position: [0, 5, 19], fov: 39, near: 0.1, far: 500 }}
          gl={{ antialias: false, stencil: false, depth: true, toneMapping: THREE.ACESFilmicToneMapping }}
        >
          <color attach="background" args={['#0a0e16']} />
          {/* drops resolution a step if the device cannot keep up, raises it again when it can */}
          <PerformanceMonitor
            flipflops={3}
            onDecline={() => setDpr((d) => Math.max(1, Math.round((d - 0.25) * 4) / 4))}
            onIncline={() => setDpr((d) => Math.min(maxDpr, Math.round((d + 0.25) * 4) / 4))}
          />
          <Suspense fallback={null}>
            <Backdrop />
            <Scene>
              <FirstFrames
                onReady={() => {
                  onReady()
                  setGrain(true)
                }}
              />
            </Scene>
          </Suspense>
        </Canvas>
      </div>
      {/* 全屏胶片噪点蒙层（multiply 混合） */}
      {grain && <NoiseOverlay />}
    </Safe>
  )
}
