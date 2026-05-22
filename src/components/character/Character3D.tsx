import React, { useRef, useMemo, Suspense } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import * as THREE from 'three';

interface Character3DProps {
  config: {
    hairStyle: string;
    hairColor: string;
    eyeStyle: string;
    skinTone: string;
    clothingStyle: string;
    accessory: string;
  };
  simplified?: boolean;
}

const AnimatedCharacter = ({ config, simplified }: Character3DProps) => {
  const meshRef = React.useRef<THREE.Group>(null);
  const leftEyeRef = useRef<THREE.Group>(null);
  const rightEyeRef = useRef<THREE.Group>(null);
  const bodyRef = useRef<THREE.Mesh>(null);
  
  useFrame((state) => {
    if (meshRef.current && !simplified) {
      // Gentle idle movement
      meshRef.current.position.y = Math.sin(state.clock.elapsedTime * 1.2) * 0.03;
      
      // Breathing effect on body
      if (bodyRef.current) {
        const breathingScale = 1 + Math.sin(state.clock.elapsedTime * 1.5) * 0.02;
        bodyRef.current.scale.set(breathingScale, 1, breathingScale);
      }

      // Blinking logic
      const blinkTime = state.clock.elapsedTime % 4; // Blink every 4 seconds
      const isBlinking = blinkTime > 3.8;
      
      if (leftEyeRef.current) leftEyeRef.current.scale.y = isBlinking ? 0.1 : 1;
      if (rightEyeRef.current) rightEyeRef.current.scale.y = isBlinking ? 0.1 : 1;
    }
  });

  return (
    <group ref={meshRef}>
      <Float speed={simplified ? 0 : 1.5} rotationIntensity={simplified ? 0 : 0.1} floatIntensity={simplified ? 0 : 0.2}>
        {/* Head */}
        <mesh position={[0, 1.25, 0]} castShadow>
          <sphereGeometry args={[0.55, 32, 32]} />
          <meshStandardMaterial color={config.skinTone || '#fcd34d'} roughness={0.3} metalness={0.05} />
        </mesh>
        
        {/* Blush - More subtle and soft */}
        <group position={[0, 1.15, 0.45]}>
          <mesh position={[0.26, 0.02, 0.1]} rotation={[Math.PI / 2, 0, 0]}>
            <sphereGeometry args={[0.1, 16, 16, 0, Math.PI * 2, 0, Math.PI / 2]} />
            <meshBasicMaterial color="#fca5a5" transparent opacity={0.3} />
          </mesh>
          <mesh position={[-0.26, 0.02, 0.1]} rotation={[Math.PI / 2, 0, 0]}>
            <sphereGeometry args={[0.1, 16, 16, 0, Math.PI * 2, 0, Math.PI / 2]} />
            <meshBasicMaterial color="#fca5a5" transparent opacity={0.3} />
          </mesh>
        </group>
        
        {/* Hair Styles - Improved Geometry */}
        {config.hairStyle === 'corto' && (
          <group position={[0, 1.32, 0]}>
            <mesh castShadow>
              <sphereGeometry args={[0.58, 32, 32, 0, Math.PI * 2, 0, Math.PI / 1.5]} />
              <meshStandardMaterial color={config.hairColor || '#3b2f2f'} roughness={0.8} />
            </mesh>
          </group>
        )}
        {config.hairStyle === 'largo' && (
          <group position={[0, 1.32, 0]}>
            <mesh castShadow>
              <sphereGeometry args={[0.58, 32, 32, 0, Math.PI * 2, 0, Math.PI / 1.6]} />
              <meshStandardMaterial color={config.hairColor || '#3b2f2f'} roughness={0.8} />
            </mesh>
            <mesh position={[0, -0.4, -0.32]} castShadow>
              <boxGeometry args={[1.05, 0.85, 0.25]} />
              <meshStandardMaterial color={config.hairColor || '#3b2f2f'} roughness={0.8} />
            </mesh>
          </group>
        )}
        {config.hairStyle === 'pinchos' && (
          <group position={[0, 1.45, 0]}>
             <mesh position={[0, -0.15, 0]} castShadow>
               <sphereGeometry args={[0.57, 32, 32, 0, Math.PI * 2, 0, Math.PI / 1.8]} />
               <meshStandardMaterial color={config.hairColor || '#3b2f2f'} roughness={0.8} />
             </mesh>
             {[0, 1, 2, 3, 4, 5, 6].map(i => (
               <mesh key={i} rotation={[0.5, Math.PI * i * 0.28, 0]} position={[0, 0.35, 0]} castShadow>
                 <coneGeometry args={[0.16, 0.55, 6]} />
                 <meshStandardMaterial color={config.hairColor || '#3b2f2f'} roughness={0.8} />
               </mesh>
             ))}
          </group>
        )}
        {config.hairStyle === 'coleta' && (
          <group position={[0, 1.32, 0]}>
            <mesh castShadow>
              <sphereGeometry args={[0.58, 32, 32, 0, Math.PI * 2, 0, Math.PI / 1.7]} />
              <meshStandardMaterial color={config.hairColor || '#3b2f2f'} roughness={0.8} />
            </mesh>
            <group position={[0, 0, -0.6]} rotation={[Math.PI / 2.2, 0, 0]}>
              <mesh castShadow>
                <capsuleGeometry args={[0.16, 0.55, 8, 8]} />
                <meshStandardMaterial color={config.hairColor || '#3b2f2f'} roughness={0.8} />
              </mesh>
              {/* Hair tie */}
              <mesh position={[0, 0.3, 0]}>
                <torusGeometry args={[0.17, 0.03, 8, 16]} />
                <meshBasicMaterial color="#ec4899" />
              </mesh>
            </group>
          </group>
        )}
        {config.hairStyle === 'afro' && (
          <mesh position={[0, 1.35, 0]} castShadow>
            <sphereGeometry args={[0.7, 32, 32]} />
            <meshStandardMaterial color={config.hairColor || '#3b2f2f'} roughness={1} />
          </mesh>
        )}

        {/* Eyes - Interactive Blinking */}
        <group position={[0, 1.32, 0.48]}>
          <group ref={leftEyeRef} position={[0.2, 0, 0]}>
            {/* White of the eye */}
            <mesh>
              <sphereGeometry args={[0.15, 16, 16]} />
              <meshBasicMaterial color="white" />
            </mesh>
            {/* Pupil */}
            <mesh position={[0, 0, 0.12]}>
              <sphereGeometry args={[0.075, 16, 16]} />
              <meshBasicMaterial color="#111" />
            </mesh>
            {/* Highlights */}
            <mesh position={[0.04, 0.04, 0.18]}>
              <sphereGeometry args={[0.025, 8, 8]} />
              <meshBasicMaterial color="#fff" />
            </mesh>
          </group>
          <group ref={rightEyeRef} position={[-0.2, 0, 0]}>
            <mesh>
              <sphereGeometry args={[0.15, 16, 16]} />
              <meshBasicMaterial color="white" />
            </mesh>
            <mesh position={[0, 0, 0.12]}>
              <sphereGeometry args={[0.075, 16, 16]} />
              <meshBasicMaterial color="#111" />
            </mesh>
            <mesh position={[0.04, 0.04, 0.18]}>
              <sphereGeometry args={[0.025, 8, 8]} />
              <meshBasicMaterial color="#fff" />
            </mesh>
          </group>
        </group>

        {/* Mouth - Animated Smile */}
        <mesh position={[0, 1.05, 0.54]} rotation={[0.4, 0, 0]}>
          <torusGeometry args={[0.09, 0.018, 16, 32, Math.PI]} />
          <meshStandardMaterial color="#333" />
        </mesh>

        {/* Body - Better capsule with breathing */}
        <mesh ref={bodyRef} position={[0, 0.35, 0]} castShadow>
          <capsuleGeometry args={[0.38, 0.7, 10, 24]} />
          <meshStandardMaterial 
            color={
              config.clothingStyle === 'ninja' ? '#111' :
              config.clothingStyle === 'mago' ? '#4c1d95' :
              config.clothingStyle === 'explorador' ? '#166534' :
              config.clothingStyle === 'guerrero' ? '#991b1b' :
              '#0ea5e9'
            } 
            metalness={0.15} 
            roughness={0.4} 
          />
        </mesh>

        {/* Arms - Fluid movement */}
        <group position={[0.52, 0.5, 0]} rotation={[0, 0, -0.4]}>
          <mesh castShadow>
            <capsuleGeometry args={[0.11, 0.42, 6, 12]} />
            <meshStandardMaterial color={config.skinTone || '#fcd34d'} roughness={0.4} />
          </mesh>
        </group>
        <group position={[-0.52, 0.5, 0]} rotation={[0, 0, 0.4]}>
          <mesh castShadow>
            <capsuleGeometry args={[0.11, 0.42, 6, 12]} />
            <meshStandardMaterial color={config.skinTone || '#fcd34d'} roughness={0.4} />
          </mesh>
        </group>

        {/* Legs - Sturdy base */}
        <mesh position={[0.18, -0.3, 0]} castShadow>
          <capsuleGeometry args={[0.14, 0.52, 6, 12]} />
          <meshStandardMaterial color="#334155" roughness={0.7} />
        </mesh>
        <mesh position={[-0.18, -0.3, 0]} castShadow>
          <capsuleGeometry args={[0.14, 0.52, 6, 12]} />
          <meshStandardMaterial color="#334155" roughness={0.7} />
        </mesh>

        {/* Accessories - Detail pass */}
        {config.accessory === 'corona' && (
          <group position={[0, 1.78, 0]}>
            <mesh castShadow>
              <cylinderGeometry args={[0.28, 0.22, 0.25, 6]} />
              <meshStandardMaterial 
                color="#fbbf24" 
                metalness={1} 
                roughness={0.1} 
                emissive="#f59e0b" 
                emissiveIntensity={0.2} 
              />
            </mesh>
            {/* Crown gems */}
            {[0, 1, 2, 3, 4, 5].map(i => (
              <mesh key={i} position={[
                Math.cos(i * Math.PI / 3) * 0.25,
                0,
                Math.sin(i * Math.PI / 3) * 0.25
              ]}>
                <sphereGeometry args={[0.04, 8, 8]} />
                <meshBasicMaterial color="#ef4444" />
              </mesh>
            ))}
          </group>
        )}
        {config.accessory === 'capa' && (
          <mesh position={[0, 0.35, -0.45]} rotation={[0.15, 0, 0]} castShadow>
            <boxGeometry args={[1, 1.45, 0.06]} />
            <meshStandardMaterial color="#b91c1c" roughness={0.9} />
          </mesh>
        )}
        {config.accessory === 'espada' && (
          <group position={[0.68, 0.52, 0.35]} rotation={[0.2, 0, 0.5]} castShadow>
            {/* Blade */}
            <mesh position={[0, 0.45, 0]}>
              <boxGeometry args={[0.1, 0.9, 0.04]} />
              <meshStandardMaterial color="#cbd5e1" metalness={1} roughness={0.1} />
            </mesh>
            {/* Crossguard */}
            <mesh position={[0, 0, 0]}>
              <boxGeometry args={[0.3, 0.08, 0.1]} />
              <meshStandardMaterial color="#a16207" metalness={0.5} />
            </mesh>
            {/* Grip */}
            <mesh position={[0, -0.15, 0]}>
              <cylinderGeometry args={[0.05, 0.05, 0.2, 8]} />
              <meshStandardMaterial color="#451a03" />
            </mesh>
          </group>
        )}
        {config.accessory === 'gafas' && (
          <group position={[0, 1.32, 0.56]}>
            <mesh position={[0.22, 0, 0]}>
              <torusGeometry args={[0.15, 0.025, 16, 32]} />
              <meshStandardMaterial color="#111" metalness={0.8} />
            </mesh>
            <mesh position={[-0.22, 0, 0]}>
              <torusGeometry args={[0.15, 0.025, 16, 32]} />
              <meshStandardMaterial color="#111" metalness={0.8} />
            </mesh>
            <mesh position={[0, 0, 0]}>
              <boxGeometry args={[0.22, 0.03, 0.01]} />
              <meshStandardMaterial color="#111" />
            </mesh>
          </group>
        )}
        {config.accessory === 'gorra' && (
          <group position={[0, 1.78, 0]} rotation={[0.2, 0, 0]}>
            <mesh castShadow>
              <sphereGeometry args={[0.46, 32, 32, 0, Math.PI * 2, 0, Math.PI / 2]} />
              <meshStandardMaterial color="#ef4444" roughness={0.6} />
            </mesh>
            <mesh position={[0, -0.1, 0.4]} rotation={[Math.PI / 2, 0, 0]} castShadow>
              <boxGeometry args={[0.65, 0.65, 0.05]} />
              <meshStandardMaterial color="#ef4444" roughness={0.6} />
            </mesh>
          </group>
        )}
        {config.accessory === 'mochila' && (
          <group position={[0, 0.4, -0.48]}>
            <mesh castShadow>
              <boxGeometry args={[0.65, 0.75, 0.35]} />
              <meshStandardMaterial color="#334155" metalness={0.1} />
            </mesh>
            {/* Straps */}
            <mesh position={[0.22, 0.1, 0.18]}>
               <boxGeometry args={[0.12, 0.42, 0.12]} />
               <meshStandardMaterial color="#475569" />
            </mesh>
            <mesh position={[-0.22, 0.1, 0.18]}>
               <boxGeometry args={[0.12, 0.42, 0.12]} />
               <meshStandardMaterial color="#475569" />
            </mesh>
          </group>
        )}
      </Float>
    </group>
  );
};

export function Character3D({ config, simplified = false }: Character3DProps) {
  if (!config) {
    return (
      <mesh position={[0, 0.4, 0]}>
        <sphereGeometry args={[0.4, 32, 32]} />
        <meshStandardMaterial color="#fcd34d" />
      </mesh>
    );
  }

  return <AnimatedCharacter config={config} simplified={simplified} />;
}


