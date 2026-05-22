import React, { useState, Suspense } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, PerspectiveCamera, Stars, ContactShadows } from '@react-three/drei';
import { 
  ChevronLeft, 
  Zap, 
  Heart, 
  Award, 
  Utensils, 
  Gamepad2, 
  ChevronRight,
  TrendingUp,
  Sparkles,
  ZapOff,
  Lock
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAppContext } from '../contexts/AppContext';
import { Pet3D } from '../components/mascot/Pet3D';
import { MascotEvolution } from '../types';

const EVOLUTION_STAGES: { id: MascotEvolution; label: string; level: number; scale: number; description: string }[] = [
  { id: 'sedentario', label: 'Sedentario', level: 1, scale: 0.8, description: 'Pequeño y tranquilo' },
  { id: 'activo', label: 'Activo', level: 3, scale: 1, description: '¡Lleno de energía!' },
  { id: 'explorador', label: 'Explorador', level: 10, scale: 1.2, description: 'Listo para la aventura' },
  { id: 'entrenador', label: 'Entrenador', level: 25, scale: 1.5, description: 'Maestro del ejercicio' },
  { id: 'leyenda', label: 'Leyenda Fitness', level: 50, scale: 1.8, description: '¡Poder total!' },
];

const MascotScreen: React.FC = () => {
  const { user, updateMascot } = useAppContext();
  const navigate = useNavigate();
  const [showAnimation, setShowAnimation] = useState<string | null>(null);

  if (!user || !user.mascot) return null;
  const mascot = user.mascot;

  const handleAction = (type: 'feed' | 'play') => {
    if (type === 'feed') {
      if (mascot.energy >= 100) return;
      updateMascot({ 
        energy: Math.min(100, mascot.energy + 20),
        happiness: Math.min(100, mascot.happiness + 5)
      });
      setShowAnimation('¡Ñam ñam! 🍎');
    } else {
      if (mascot.energy < 10) {
        setShowAnimation('¡Estoy muy cansado! 😴');
        return;
      }
      updateMascot({ 
        energy: Math.max(0, mascot.energy - 10),
        happiness: Math.min(100, mascot.happiness + 25)
      });
      setShowAnimation('¡Yujuuuu! 🎾');
    }
    
    setTimeout(() => setShowAnimation(null), 2000);
  };

  const getEvolutionLabel = (evo: string) => {
    switch(evo) {
      case 'sedentario': return 'Sedentario';
      case 'activo': return 'Activo';
      case 'explorador': return 'Explorador';
      case 'entrenador': return 'Entrenador';
      case 'leyenda': return 'Leyenda Fitness';
      default: return evo;
    }
  };

  const nextEvolution = mascot.evolution === 'sedentario' ? 'Activo' : 
                   mascot.evolution === 'activo' ? 'Explorador' : 
                   mascot.evolution === 'explorador' ? 'Entrenador' : 
                   mascot.evolution === 'entrenador' ? 'Leyenda Fitness' : 'Máximo';
  
  const xpProgress = (mascot.xp / mascot.nextLevelXp) * 100;

  return (
    <div className="min-h-screen bg-sky-400 font-sans flex flex-col overflow-hidden relative">
      {/* Background Decor */}
      <div className="absolute inset-0 z-0 bg-gradient-to-b from-sky-400 via-sky-300 to-sky-200" />
      <div className="absolute top-20 left-10 w-32 h-32 bg-white/20 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-40 right-10 w-40 h-40 bg-yellow-200/20 rounded-full blur-3xl" />

      {/* Header */}
      <div className="p-6 flex items-center justify-between relative z-10 pb-1">
        <button 
          onClick={() => navigate(-1)}
          className="bg-white/30 backdrop-blur-md p-3 rounded-2xl border-2 border-white/40 shadow-lg text-sky-900 active:scale-95 transition-all"
        >
          <ChevronLeft size={24} />
        </button>
        <div className="flex flex-col items-center">
          <h2 className="text-2xl font-black text-sky-900 uppercase italic tracking-tighter shadow-sm">
            COMPAÑERO VIRTUAL
          </h2>
          <div className="flex items-center gap-1 bg-yellow-400 px-3 py-1 rounded-full shadow-md border-2 border-white">
            <Award size={14} className="text-sky-900" />
            <span className="text-[10px] font-black text-sky-900 uppercase">Nivel {mascot.level}</span>
          </div>
        </div>
        <div className="w-12 h-12" /> {/* Spacer */}
      </div>

      {/* Evolution Gallery */}
      <div className="relative z-10 px-6 py-2">
        <h3 className="text-sky-900 text-[10px] font-black uppercase tracking-[0.2em] mb-4 text-center opacity-70">
          LÍNEA DE EVOLUCIÓN
        </h3>
        <div className="flex gap-4 overflow-x-auto no-scrollbar pb-6 px-2 -mx-2 items-end">
          {EVOLUTION_STAGES.map((stage) => {
            const isUnlocked = mascot.level >= stage.level;
            const isCurrent = mascot.evolution === stage.id;
            
            return (
              <div key={stage.id} className="flex flex-col items-center gap-3 shrink-0">
                <motion.div 
                  initial={false}
                  animate={{ 
                    scale: isCurrent ? 1.05 : 1,
                    y: isCurrent ? -10 : 0
                  }}
                  className={`relative w-36 h-48 rounded-[2.5rem] border-4 transition-all duration-500 overflow-hidden flex flex-col ${
                    isCurrent 
                      ? 'bg-sky-600 border-yellow-400 shadow-[0_15px_30px_rgba(2,132,199,0.4)]' 
                      : (isUnlocked ? 'bg-white/40 border-white shadow-xl' : 'bg-black/10 border-white/20 opacity-60')
                  }`}
                >
                  {/* Stage Label Overlay */}
                  <div className={`absolute top-4 inset-x-0 text-center z-20 ${isCurrent ? 'text-yellow-300' : 'text-sky-900'}`}>
                    <span className="text-[10px] font-black uppercase tracking-tighter block">{stage.label}</span>
                    <span className="text-[8px] font-bold opacity-60">LVL {stage.level}</span>
                  </div>

                  {/* Icon if locked */}
                  {!isUnlocked && (
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-30 bg-black/40 p-2 rounded-full backdrop-blur-sm border border-white/20">
                      <Lock size={16} className="text-white" />
                    </div>
                  )}

                  {/* 3D Model Instance */}
                  <div className="flex-1 w-full mt-4">
                    <Canvas>
                      <PerspectiveCamera makeDefault position={[0, 0, 2.2]} fov={50} />
                      <ambientLight intensity={1.5} />
                      <pointLight position={[5, 10, 5]} intensity={1} />
                      <Pet3D 
                        evolution={stage.id} 
                        isHappy={isCurrent} 
                        isSleeping={!isUnlocked} 
                        scale={stage.scale * 0.8}
                      />
                    </Canvas>
                  </div>

                  {/* Unlock Status Footer */}
                  <div className={`py-3 text-center ${isCurrent ? 'bg-yellow-400' : (isUnlocked ? 'bg-sky-400' : 'bg-transparent text-white/50')}`}>
                    <span className={`text-[10px] font-black uppercase tracking-tighter ${isCurrent ? 'text-sky-900' : 'text-white'}`}>
                      {isCurrent ? 'ACTUAL' : (isUnlocked ? 'CONSEGUIDO' : 'BLOQUEADO')}
                    </span>
                  </div>
                </motion.div>
                
                {isCurrent && (
                  <motion.div 
                    layoutId="current-arrow"
                    className="w-0 h-0 border-l-[8px] border-l-transparent border-r-[8px] border-r-transparent border-b-[12px] border-b-white"
                  />
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Mascot View */}
      <div className="flex-1 relative z-10 flex flex-col">
        <div className="flex-1 min-h-[300px] relative">
          <AnimatePresence>
            {showAnimation && (
              <motion.div 
                initial={{ scale: 0, y: 0, opacity: 0 }}
                animate={{ scale: 1, y: -50, opacity: 1 }}
                exit={{ scale: 0, opacity: 0 }}
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white px-6 py-3 rounded-full shadow-2xl border-4 border-yellow-400 z-30 font-black text-sky-900 text-lg uppercase italic"
              >
                {showAnimation}
              </motion.div>
            )}
          </AnimatePresence>

          <Canvas shadows>
            <PerspectiveCamera makeDefault position={[0, 1.5, 4]} fov={40} />
            <ambientLight intensity={0.8} />
            <Stars radius={100} depth={50} count={2000} factor={4} saturation={0} fade speed={1} />
            <spotLight position={[5, 10, 5]} angle={0.25} penumbra={1} intensity={2} castShadow />
            
            <Suspense fallback={null}>
              <ContactShadows position={[0, -0.9, 0]} opacity={0.4} scale={10} blur={2} far={1} />
              <Pet3D 
                evolution={mascot.evolution} 
                isHappy={mascot.happiness > 70} 
                isSleeping={mascot.energy < 20} 
              />
            </Suspense>
            
            <OrbitControls 
              enableZoom={false} 
              enablePan={false} 
              minPolarAngle={Math.PI/3} 
              maxPolarAngle={Math.PI/1.8} 
            />
          </Canvas>

          {/* Info Badge */}
          <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center">
            <motion.div 
              animate={{ y: [0, -5, 0] }}
              transition={{ repeat: Infinity, duration: 2 }}
              className="bg-white/30 backdrop-blur-xl border-4 border-white/40 px-8 py-3 rounded-[2rem] shadow-2xl flex items-center gap-3"
            >
              <div className="flex flex-col">
                <span className="text-[10px] font-black text-sky-900/60 uppercase tracking-widest">{getEvolutionLabel(mascot.evolution)}</span>
                <span className="text-xl font-black text-sky-900 uppercase italic leading-tight">{mascot.name}</span>
              </div>
              <div className="h-8 w-[2px] bg-sky-900/10" />
              <div className="flex flex-col items-center">
                <span className="text-[10px] font-black text-sky-900/60 uppercase tracking-widest">XP</span>
                <span className="text-sm font-black text-sky-900">{Math.round(mascot.xp)}/{mascot.nextLevelXp}</span>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Action Panel */}
        <motion.div 
          initial={{ y: 100 }}
          animate={{ y: 0 }}
          className="bg-white rounded-t-[4rem] px-8 pt-10 pb-8 shadow-[0_-20px_50px_rgba(2,132,199,0.2)] border-t-8 border-white flex flex-col"
        >
          <div className="max-w-md mx-auto w-full space-y-8">
            {/* XP Progress Bar */}
            <div className="space-y-2">
              <div className="flex justify-between items-end">
                <div className="flex items-center gap-2">
                  <TrendingUp size={16} className="text-sky-400" />
                  <span className="text-xs font-black text-sky-900 uppercase tracking-tighter">SIGUIENTE EVOLUCIÓN:</span>
                  <span className="text-xs font-black text-sky-400 uppercase tracking-tighter">{nextEvolution}</span>
                </div>
                <span className="text-xs font-black text-sky-400">{Math.round(xpProgress)}%</span>
              </div>
              <div className="h-4 bg-sky-50 rounded-full overflow-hidden border-2 border-sky-100 p-0.5">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: `${xpProgress}%` }}
                  className="h-full bg-gradient-to-r from-sky-400 to-sky-600 rounded-full relative"
                >
                  <div className="absolute inset-0 bg-gradient-to-b from-white/30 to-transparent" />
                </motion.div>
              </div>
            </div>

            {/* Stats Bars */}
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-sky-50 p-4 rounded-3xl border-2 border-sky-100">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2 text-sky-900">
                    <Zap size={16} className="text-yellow-500 fill-current" />
                    <span className="text-[10px] font-black uppercase tracking-widest">Energía</span>
                  </div>
                  <span className="text-xs font-black text-sky-900">{Math.round(mascot.energy)}%</span>
                </div>
                <div className="h-2 bg-white rounded-full overflow-hidden border border-sky-100">
                  <motion.div 
                    animate={{ width: `${mascot.energy}%` }}
                    className={`h-full ${mascot.energy < 20 ? 'bg-red-400' : 'bg-yellow-400'}`}
                  />
                </div>
              </div>
              <div className="bg-sky-50 p-4 rounded-3xl border-2 border-sky-100">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2 text-sky-900">
                    <Heart size={16} className="text-pink-500 fill-current" />
                    <span className="text-[10px] font-black uppercase tracking-widest">Ánimo</span>
                  </div>
                  <span className="text-xs font-black text-sky-900">{Math.round(mascot.happiness)}%</span>
                </div>
                <div className="h-2 bg-white rounded-full overflow-hidden border border-sky-100">
                  <motion.div 
                    animate={{ width: `${mascot.happiness}%` }}
                    className={`h-full ${mascot.happiness < 30 ? 'bg-orange-400' : 'bg-pink-500'}`}
                  />
                </div>
              </div>
            </div>

            {/* Care Actions */}
            <div>
              <h3 className="text-center text-xs font-black text-sky-900/30 uppercase tracking-[0.2em] mb-6">CUIDA A TU MASCOTA</h3>
              <div className="grid grid-cols-2 gap-4">
                <button 
                  onClick={() => handleAction('feed')}
                  disabled={mascot.energy >= 100}
                  className="group py-6 bg-white border-4 border-sky-100 rounded-[2.5rem] flex flex-col items-center gap-3 shadow-lg hover:border-yellow-400 hover:-translate-y-1 transition-all active:translate-y-1 disabled:opacity-30 disabled:grayscale"
                >
                  <div className="w-12 h-12 bg-sky-50 rounded-2xl flex items-center justify-center group-hover:bg-yellow-100 transition-colors">
                    <Utensils size={24} className="text-sky-400 group-hover:text-yellow-600" />
                  </div>
                  <span className="font-black text-sky-900 uppercase italic tracking-tighter">ALIMENTAR</span>
                </button>
                <button 
                  onClick={() => handleAction('play')}
                  disabled={mascot.energy < 10}
                  className="group py-6 bg-white border-4 border-sky-100 rounded-[2.5rem] flex flex-col items-center gap-3 shadow-lg hover:border-pink-400 hover:-translate-y-1 transition-all active:translate-y-1 disabled:opacity-30 disabled:grayscale"
                >
                  <div className="w-12 h-12 bg-sky-50 rounded-2xl flex items-center justify-center group-hover:bg-pink-100 transition-colors">
                    <Gamepad2 size={24} className="text-sky-400 group-hover:text-pink-600" />
                  </div>
                  <span className="font-black text-sky-900 uppercase italic tracking-tighter">JUGAR</span>
                </button>
              </div>
            </div>

            {/* Evolution Motivation */}
            <div className="bg-sky-900/5 p-6 rounded-[2.5rem] flex items-center gap-4 border-2 border-dashed border-sky-900/10">
              <div className="w-10 h-10 bg-white rounded-xl shadow-sm flex items-center justify-center shrink-0">
                <Sparkles className="text-yellow-500" size={20} />
              </div>
              <p className="text-[10px] font-bold text-sky-900/70 italic leading-relaxed">
                ¡Sigue caminando y superando retos para ver cómo {mascot.name} evoluciona a su forma <span className="text-sky-900 font-black uppercase text-xs">{nextEvolution}</span>!
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default MascotScreen;
