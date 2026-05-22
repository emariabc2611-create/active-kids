import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float, Sparkles } from '@react-three/drei';
import * as THREE from 'three';
import { MascotEvolution } from '../../types';

interface Pet3DProps {
  evolution: MascotEvolution;
  isHappy?: boolean;
  isSleeping?: boolean;
  scale?: number;
}

export const Pet3D: React.FC<Pet3DProps> = ({ evolution, isHappy = false, isSleeping = false, scale = 1 }) => {
  const meshRef = useRef<THREE.Group>(null);
  const bodyRef = useRef<THREE.Mesh>(null);
  
  useFrame((state) => {
    if (meshRef.current) {
      // Basic idle animation
      const speed = isHappy ? 4 : (isSleeping ? 0.3 : 1.5);
      const intensity = isHappy ? 0.2 : (isSleeping ? 0.01 : 0.08);
      meshRef.current.position.y = Math.sin(state.clock.elapsedTime * speed) * intensity;
      
      if (!isSleeping) {
        meshRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.2;
      }

      // Energy vibration for higher levels
      if (evolution === 'entrenador' || evolution === 'leyenda') {
        const shake = Math.sin(state.clock.elapsedTime * 10) * 0.01;
        meshRef.current.position.x = shake;
      }
    }

    if (bodyRef.current && (evolution === 'leyenda')) {
      bodyRef.current.rotation.z += 0.01;
      bodyRef.current.rotation.x += 0.005;
    }
  });

  const getBodyColor = () => {
    switch(evolution) {
      case 'sedentario': return '#cbd5e1'; // Slate 300
      case 'activo': return '#fbbf24'; // Amber 400
      case 'explorador': return '#10b981'; // Emerald 500
      case 'entrenador': return '#8b5cf6'; // Violet 500
      case 'leyenda': return '#f43f5e'; // Rose 500
      default: return '#fbbf24';
    }
  };

  return (
    <group ref={meshRef} scale={scale}>
      <Float speed={isHappy ? 6 : 2} rotationIntensity={0.5} floatIntensity={0.5}>
        {/* Main Body */}
        <mesh ref={bodyRef} position={[0, 0, 0]} castShadow>
          {evolution === 'sedentario' && <sphereGeometry args={[0.45, 32, 32]} />}
          {evolution === 'activo' && <capsuleGeometry args={[0.4, 0.4, 4, 16]} />}
          {evolution === 'explorador' && <dodecahedronGeometry args={[0.55]} />}
          {evolution === 'entrenador' && <octahedronGeometry args={[0.65]} />}
          {evolution === 'leyenda' && <torusKnotGeometry args={[0.4, 0.15, 128, 32]} />}
          <meshStandardMaterial 
            color={getBodyColor()} 
            metalness={evolution === 'leyenda' ? 0.8 : 0.2} 
            roughness={evolution === 'sedentario' ? 0.8 : 0.1}
            emissive={evolution === 'leyenda' ? '#f43f5e' : '#000000'}
            emissiveIntensity={evolution === 'leyenda' ? 0.5 : 0}
          />
        </mesh>

        {/* Eyes */}
        {!isSleeping ? (
          <group position={[0, 0.1, 0.45]}>
            <mesh position={[0.18, 0, 0]}>
              <sphereGeometry args={[evolution === 'sedentario' ? 0.05 : 0.08]} />
              <meshStandardMaterial color="black" />
            </mesh>
            <mesh position={[-0.18, 0, 0]}>
              <sphereGeometry args={[evolution === 'sedentario' ? 0.05 : 0.08]} />
              <meshStandardMaterial color="black" />
            </mesh>
            {isHappy && (
              <mesh position={[0, -0.15, 0]} rotation={[Math.PI / 2, 0, 0]}>
                <torusGeometry args={[0.1, 0.02, 16, 32, Math.PI]} />
                <meshStandardMaterial color="black" />
              </mesh>
            )}
          </group>
        ) : (
          <group position={[0, 0.1, 0.45]}>
            <mesh position={[0.15, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
              <capsuleGeometry args={[0.01, 0.1, 4, 8]} />
              <meshStandardMaterial color="black" />
            </mesh>
            <mesh position={[-0.15, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
              <capsuleGeometry args={[0.01, 0.1, 4, 8]} />
              <meshStandardMaterial color="black" />
            </mesh>
          </group>
        )}

        {/* Level Specific Accessories */}
        {evolution === 'activo' && (
          <group position={[0, 0.5, 0]}>
            <mesh rotation={[Math.PI / 2, 0, 0]}>
              <torusGeometry args={[0.2, 0.05, 16, 32]} />
              <meshStandardMaterial color="#ef4444" />
            </mesh>
          </group>
        )}

        {evolution === 'explorador' && (
          <group position={[0, 0, -0.4]}>
            <mesh>
              <boxGeometry args={[0.4, 0.5, 0.3]} />
              <meshStandardMaterial color="#b45309" />
            </mesh>
            {/* Water Bottle */}
            <mesh position={[0.25, -0.1, 0]}>
              <cylinderGeometry args={[0.08, 0.08, 0.3]} />
              <meshStandardMaterial color="#0ea5e9" />
            </mesh>
          </group>
        )}

        {evolution === 'entrenador' && (
          <group>
            {/* Energy Wings/Stabilizers */}
            <mesh position={[0.6, 0.2, -0.2]} rotation={[0, 0.5, -0.5]}>
              <boxGeometry args={[0.1, 0.8, 0.4]} />
              <meshStandardMaterial color="#a78bfa" transparent opacity={0.6} />
            </mesh>
            <mesh position={[-0.6, 0.2, -0.2]} rotation={[0, -0.5, 0.5]}>
              <boxGeometry args={[0.1, 0.8, 0.4]} />
              <meshStandardMaterial color="#a78bfa" transparent opacity={0.6} />
            </mesh>
          </group>
        )}

        {evolution === 'leyenda' && (
          <group>
            <Sparkles count={80} scale={2} size={3} speed={0.8} color="#f43f5e" />
            <mesh position={[0, 0, 0]}>
              <sphereGeometry args={[0.8]} />
              <meshStandardMaterial color="white" transparent opacity={0.15} wireframe />
            </mesh>
            {/* Crown of Light */}
            <group position={[0, 0.7, 0]}>
              <Sparkles count={20} scale={0.5} size={4} speed={2} color="#fbbf24" />
            </group>
          </group>
        )}
      </Float>
    </group>
  );
};
