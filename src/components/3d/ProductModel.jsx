import { useRef, useEffect } from 'react';
import { useFrame } from '@react-three/fiber';
import { useGLTF } from '@react-three/drei';
import { useProductRotation } from '../../hooks/useProductRotation';


useGLTF.preload('/models/shoe.glb');

export default function ProductModel({path, color}) {
    const {scene } = useGLTF(path);
    // const ref = useRef();

    const {ref, onPointerDown, onPointerUp} = useProductRotation(0.4);

    useEffect(() => {
        scene.traverse((child) => {
            if (child.isMesh){
                child.castShadow = true;
                child.receiveShadow = true;

                if (child.material){
                    child.material = child.material.clone();
                    child.material.color.set(color);
                }
            }
        });
    }, [scene, color]);

    useFrame((state, delta) => {
        if (ref.current) {
            ref.current.rotation.y += delta * 0.4;
        }
    });

    return(
        <primitive 
        ref={ref}
        onPointerDown={onPointerDown}
        onPointerUp={onPointerUp}
        object={scene}
        scale={0.8}
        position={[0, 0, 0]}
        />
    );
}