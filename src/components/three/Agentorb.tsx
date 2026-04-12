import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { MeshDistortMaterial, Sphere } from '@react-three/drei'
import * as THREE from 'three'

interface Props {
  position: [number, number, number]
  color: string
  speed?: number
  distort?: number
  scale?: number
  delay?: number
}

export default function AgentOrb({ position, color, speed = 1, distort = 0.4, scale = 1, delay = 0 }: Props) {
  const meshRef = useRef<THREE.Mesh>(null)
  const t = useRef(delay)

  useFrame((_, delta) => {
    t.current += delta * speed
    if (!meshRef.current) return
    meshRef.current.position.y = position[1] + Math.sin(t.current * 0.8) * 0.3
    meshRef.current.rotation.x += delta * 0.2
    meshRef.current.rotation.z += delta * 0.15
  })

  return (
    <Sphere ref={meshRef} args={[1, 64, 64]} position={position} scale={scale}>
      <MeshDistortMaterial
        color={color}
        distort={distort}
        speed={2}
        roughness={0.1}
        metalness={0.8}
        envMapIntensity={1}
      />
    </Sphere>
  )
}
