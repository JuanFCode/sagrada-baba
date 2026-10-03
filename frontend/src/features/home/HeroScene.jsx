import { Canvas } from '@react-three/fiber'
import AmbientScene from './AmbientScene'

// Módulo separado para que three.js se cargue con React.lazy, fuera del bundle inicial.
export default function HeroScene() {
  return (
    <Canvas dpr={[1, 1.75]} gl={{ antialias: true, alpha: true }} camera={{ position: [0, 0, 5], fov: 45 }}>
      <AmbientScene />
    </Canvas>
  )
}
