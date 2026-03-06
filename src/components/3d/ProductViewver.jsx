import { Canvas } from '@react-three/fiber'
import { OrbitControls, useGLTF } from '@react-three/drei'
import { Suspense } from 'react'
import ProductLights from './ProductLights';
import ProductControls from './ProductControls';
import ProductModel from './ProductModel';

function Loader() {
  return (
    <mesh>
      <torusGeometry args={[0.6, 0.2, 16, 40]}/>
      <meshBasicMaterial color={'#F59E0B'} wireframe/>
    </mesh>
  )
}

export default function ProductViewver({modelPath, color}) {

  return (
    <Canvas
    shadows
    dpr={[1,2]}
    camera={{position: [0,0,0], fov: 45}}
    className='w-full h-full'
    >
      <ProductLights/>
      <ProductControls/>

      {/* Suspence = fallback pendant fetch GLB */}
      <Suspense fallback={<Loader/>}>
        <ProductModel path={modelPath} color={color} />
      </Suspense>
    </Canvas>
  )
}