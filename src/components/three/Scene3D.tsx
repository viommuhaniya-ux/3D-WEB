import { Canvas } from '@react-three/fiber'
import { Environment, Float } from '@react-three/drei'
import AgentOrb from './AgentOrb'
import ParticleField from './ParticleField'
import FloatingGrid from './FloatingGrid'

const AGENT_ORBS = [
  { position: [-3.5, 0.5, -2] as [number,number,number], color: '#6366f1', speed: 0.7, distort: 0.5, scale: 1.1, delay: 0 },
  { position: [3.2, -0.3, -3] as [number,number,number], color: '#8b5cf6', speed: 0.9, distort: 0.45, scale: 0.85, delay: 1 },
  { position: [0.5, 2.2, -4] as [number,number,number], color: '#0ea5e9', speed: 0.6, distort: 0.55, scale: 0.7, delay: 2 },
  { position: [-1.5, -2, -3.5] as [number,number,number], color: '#10b981', speed: 1.1, distort: 0.4, scale: 0.6, delay: 0.5 },
]

interface Props {
  scrollY: number
}

// Detect low-power / mobile devices
const isMobile = typeof window !== 'undefined' && window.matchMedia('(pointer: coarse)').matches

export default function Scene3D({ scrollY }: Props) {
  return (
    <Canvas
      camera={{ position: [0, 0, 6], fov: 60 }}
      gl={{ antialias: !isMobile, alpha: true, powerPreference: isMobile ? 'low-power' : 'high-performance' }}
      dpr={isMobile ? [1, 1] : [1, 1.5]}
      style={{ position: 'absolute', inset: 0 }}
    >
      <ambientLight intensity={0.3} />
      <pointLight position={[5, 5, 5]} intensity={1} color="#6366f1" />
      <pointLight position={[-5, -5, 3]} intensity={0.8} color="#0ea5e9" />
      <pointLight position={[0, 3, 2]} intensity={0.5} color="#ffffff" />

      {/* Fewer particles on mobile */}
      <ParticleField count={isMobile ? 600 : 1800} scrollY={scrollY} />
      <FloatingGrid scrollY={scrollY} />

      {/* Fewer orbs on mobile */}
      {(isMobile ? AGENT_ORBS.slice(0, 2) : AGENT_ORBS).map((orb, i) => (
        <Float key={i} speed={1.5} rotationIntensity={0.3} floatIntensity={0.5}>
          <AgentOrb {...orb} />
        </Float>
      ))}

      <Environment preset="night" />
    </Canvas>
  )
}
