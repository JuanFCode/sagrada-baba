import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Sparkles, Float, MeshDistortMaterial } from '@react-three/drei'

// Escena ambiental ligera para el Home: una gema de resina flotando entre
// partículas tipo brasa/humo. Geometría primitiva + shader de distorsión:
// el realismo viene del material, no de un modelo 3D pesado.
function ResinGem() {
  const meshRef = useRef(null)

  useFrame((_, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += delta * 0.15
    }
  })

  return (
    <Float speed={1.4} rotationIntensity={0.6} floatIntensity={1.2}>
      <mesh ref={meshRef} position={[1.6, 0.2, -1]} scale={0.75}>
        <icosahedronGeometry args={[1, 4]} />
        <MeshDistortMaterial
          color="#8b3ffb"
          emissive="#4a1a8f"
          emissiveIntensity={0.4}
          roughness={0.25}
          metalness={0.3}
          distort={0.3}
          speed={1.6}
          transparent
          opacity={0.65}
        />
      </mesh>
    </Float>
  )
}

export default function AmbientScene() {
  return (
    <>
      <ambientLight intensity={0.9} color="#a99cc4" />
      <pointLight position={[4, 3, 4]} intensity={8} color="#ff7a1a" />
      <pointLight position={[-4, -2, -3]} intensity={5} color="#8b3ffb" />
      <ResinGem />
      <Sparkles count={80} scale={7} size={2.5} speed={0.25} color="#f2c14e" opacity={0.6} />
    </>
  )
}
