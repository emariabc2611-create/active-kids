import React from 'react';
import { motion } from 'motion/react';
import { Canvas } from '@react-three/fiber';
import { PerspectiveCamera } from '@react-three/drei';
import { useNavigate } from 'react-router-dom';
import { useAppContext } from '../../contexts/AppContext';
import { Pet3D } from './Pet3D';

export const FloatingMascot: React.FC = () => {
  const { user } = useAppContext();
  const navigate = useNavigate();
  
  if (!user || !user.mascot) return null;
  
  const mascot = user.mascot;

  return (
    <motion.div 
      initial={{ scale: 0, x: 20, y: 20 }}
      animate={{ scale: 1, x: 0, y: 0 }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      onClick={() => navigate('/mascot')}
      className="fixed bottom-24 right-6 w-20 h-20 bg-white/40 backdrop-blur-xl rounded-full border-4 border-white shadow-2xl z-[50] overflow-hidden cursor-pointer"
    >
      <div className="w-full h-full">
        <Canvas>
          <PerspectiveCamera makeDefault position={[0, 0, 1.8]} fov={50} />
          <ambientLight intensity={1.5} />
          <Pet3D 
            evolution={mascot.evolution} 
            isHappy={mascot.happiness > 70} 
            isSleeping={mascot.energy < 20} 
          />
        </Canvas>
      </div>
      
      {/* Energy Notch */}
      <div className="absolute bottom-0 inset-x-0 h-1 bg-sky-200">
        <motion.div 
          className="h-full bg-yellow-400"
          animate={{ width: `${mascot.energy}%` }}
        />
      </div>
    </motion.div>
  );
};
