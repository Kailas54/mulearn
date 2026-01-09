import React, { useRef } from 'react';
import { useGLTF } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';
import modelPath from '../assets/model.glb';

export default function Model(props) {
    const { scene } = useGLTF(modelPath);
    const meshRef = useRef();

    useFrame((state) => {
        if (meshRef.current) {
            // Add a slow rotation
            meshRef.current.rotation.y += 0.005;
            // Floating effect
            meshRef.current.position.y = Math.sin(state.clock.elapsedTime) * 0.2;
        }
    });

    return <primitive ref={meshRef} object={scene} {...props} />;
}
