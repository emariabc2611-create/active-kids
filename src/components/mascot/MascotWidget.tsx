import React, { useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, PerspectiveCamera, Environment } from '@react-three/drei';
import { Heart, Zap, Award, ChevronRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAppContext } from '../../contexts/AppContext';
import { Pet3D } from './Pet3D';

export const MascotWidget: React.FC = () => {
  const { user, activeSession } = useAppContext();
  const navigate = useNavigate();
  
  if (!user || !user.mascot) return null;
  
  const mascot = user.mascot;
  
  const message = useMemo(() => {
    if (mascot.energy < 20) return "¡Necesito descansar! 😴";
    if (mascot.happiness < 30) return "¡Vamos a jugar un rato! 🎾";
    if (activeSession.isActive) {
      if (activeSession.distance > 2) return "¡Mira qué lejos hemos llegado! 🔥";
      if (activeSession.distance > 1) return "¡Sigue así, encontraremos seres épicos! 🌟";
      return "¡Me encanta caminar contigo! 🐾";
    }
    if (mascot.evolution === 'sedentario') return "¡Vamos a movernos! Cuanto más lejos vayas, más rarezas habrá 🗺️";
    if (mascot.evolution === 'activo') return "¡Me siento con mucha energía! ¡Vamos a por seres raros! ⚡";
    if (mascot.evolution === 'explorador') return "¡Busquemos nuevos retos en zonas lejanas! 🧭";
    if (mascot.evolution === 'entrenador') return "¡A entrenar a tope! ¡Las leyendas están lejos! 💪";
    if (mascot.evolution === 'leyenda') return "¡Somos una leyenda fitness! ✨";
    return "¡Hola! ¿Vamos a explorar? 🌈";
  }, [mascot.energy, mascot.happiness, mascot.evolution, activeSession.isActive, activeSession.distance]);

  const isSleeping = mascot.energy < 20;

  return (
    <div 
      className="bg-white rounded-[2.5rem] p-6 shadow-xl border-4 border-sky-100 flex items-center gap-6 relative overflow-hidden group cursor-pointer"
      onClick={() => navigate('/mascot')}
    >
      <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
        <Award size={80} className="text-sky-900" />
      </div>

      {/* Mascot 3D View */}
      <div className="w-24 h-24 relative bg-sky-50 rounded-3xl overflow-hidden shrink-0 border-2 border-sky-100 shadow-inner">
        <Canvas>
          <PerspectiveCamera makeDefault position={[0, 0, 2]} fov={50} />
          <ambientLight intensity={1} />
          <pointLight position={[5, 5, 5]} intensity={1} />
          <Pet3D evolution={mascot.evolution} isHappy={mascot.happiness > 70} isSleeping={isSleeping} />
          <OrbitControls enableZoom={false} enablePan={false} />
        </Canvas>
      </div>

      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 mb-1">
          <h3 className="text-lg font-black text-sky-900 uppercase italic tracking-tighter truncate">
            {mascot.name}
          </h3>
          <span className="bg-yellow-400 text-sky-900 text-[10px] font-black px-2 py-0.5 rounded-full shadow-sm">
            NIVEL {mascot.level}
          </span>
        </div>

        {/* Message Bubble */}
        <div className="mb-3 relative">
          <div className="bg-sky-50 p-2.5 rounded-2xl rounded-tl-none border-2 border-sky-100">
            <p className="text-xs font-bold text-sky-700 italic">
              {message}
            </p>
          </div>
          <div className="absolute top-0 -left-2 w-0 h-0 border-t-[8px] border-t-sky-100 border-r-[8px] border-r-transparent" />
        </div>

        {/* Mini Stats */}
        <div className="flex gap-4">
          <div className="flex-1">
            <div className="flex items-center justify-between text-[10px] font-black text-sky-900/40 uppercase mb-1">
              <div className="flex items-center gap-1">
                <Zap size={10} className="text-yellow-400 fill-current" />
                <span>Energía</span>
              </div>
              <span>{Math.round(mascot.energy)}%</span>
            </div>
            <div className="h-1.5 bg-sky-50 rounded-full overflow-hidden border border-sky-100">
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: `${mascot.energy}%` }}
                className={`h-full ${mascot.energy < 20 ? 'bg-red-400' : 'bg-yellow-400'}`}
              />
            </div>
          </div>
          <div className="flex-1">
            <div className="flex items-center justify-between text-[10px] font-black text-sky-900/40 uppercase mb-1">
              <div className="flex items-center gap-1">
                <Heart size={10} className="text-pink-400 fill-current" />
                <span>Ánimo</span>
              </div>
              <span>{Math.round(mascot.happiness)}%</span>
            </div>
            <div className="h-1.5 bg-sky-50 rounded-full overflow-hidden border border-sky-100">
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: `${mascot.happiness}%` }}
                className={`h-full ${mascot.happiness < 30 ? 'bg-orange-400' : 'bg-pink-400'}`}
              />
            </div>
          </div>
        </div>
      </div>

      <ChevronRight className="text-sky-200 group-hover:text-sky-400 transition-colors" size={24} />
    </div>
  );
};
