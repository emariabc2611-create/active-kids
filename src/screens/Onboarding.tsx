import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { Sword, LogIn, Zap, Star, Trophy, Target } from 'lucide-react';

const Onboarding: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="h-screen w-screen flex flex-col relative overflow-hidden bg-sky-400 font-sans">
      {/* Background Decoration */}
      <div className="absolute inset-0 opacity-10 pointer-events-none grid grid-cols-4 gap-8 p-8 overflow-hidden">
        {Array.from({ length: 16 }).map((_, i) => (
          <motion.div
            key={i}
            animate={{ 
              rotate: [0, 10, -10, 0],
              scale: [1, 1.1, 0.9, 1] 
            }}
            transition={{ duration: 5 + i, repeat: Infinity, ease: "easeInOut" }}
          >
            <Star className="text-white" size={40} />
          </motion.div>
        ))}
      </div>

      {/* Floating Animated Kids (Drawings) */}
      <FloatingKid seed="correr" delay={0} pos="top-10 left-10" label="¡CORRE!" />
      <FloatingKid seed="saltar" delay={2} pos="bottom-40 -left-10" label="¡SALTA!" />
      <FloatingKid seed="jugar" delay={1} pos="top-40 -right-10" label="¡EXPLORA!" />
      <FloatingKid seed="ganar" delay={3} pos="bottom-24 right-5" label="¡GANA!" />

      {/* Content Container */}
      <div className="relative z-10 flex-1 flex flex-col items-center justify-between px-8 py-16 text-center text-white">
        
        {/* Logo Section */}
        <motion.div
          initial={{ scale: 0, y: -50 }}
          animate={{ scale: 1, y: 0 }}
          transition={{ type: 'spring', bounce: 0.6, duration: 1 }}
          className="flex flex-col items-center"
        >
          <div className="bg-white p-7 rounded-[3rem] shadow-[0_15px_0_rgba(2,132,199,0.3)] mb-6 ring-8 ring-white/20 relative">
            <motion.div
              animate={{ rotate: [0, 15, -15, 0] }}
              transition={{ repeat: Infinity, duration: 2 }}
            >
              <Sword size={80} className="text-sky-500" strokeWidth={3} />
            </motion.div>
            <div className="absolute -top-4 -right-4 bg-yellow-400 p-3 rounded-2xl shadow-lg border-4 border-white">
               <Trophy size={24} className="text-sky-900" />
            </div>
          </div>
          
          <div className="space-y-0">
            <motion.h1 
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="text-6xl font-black tracking-tighter drop-shadow-[0_6px_0_rgba(0,112,189,0.5)] uppercase italic leading-none"
            >
              ACTIVE <span className="text-yellow-300">KIDS</span>
            </motion.h1>
            
            <div className="flex items-center justify-center gap-2 mt-4 bg-sky-600/40 backdrop-blur-md px-4 py-2 rounded-full border border-white/20">
              <Zap size={16} className="text-yellow-300 fill-current" />
              <p className="text-sm font-black tracking-widest text-sky-50 drop-shadow-md">
                EL JUEGO DONDE TU CUERPO ES EL MANDO
              </p>
            </div>
          </div>
        </motion.div>

        {/* Action Buttons */}
        <motion.div 
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.6, type: 'spring' }}
          className="w-full max-w-sm space-y-6"
        >
          <motion.button
            whileHover={{ scale: 1.05, rotate: 1 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => navigate('/auth?mode=register')}
            className="group w-full py-5 bg-yellow-400 text-sky-900 rounded-[2.5rem] font-black text-2xl shadow-[0_10px_0_rgba(202,138,4,1)] flex items-center justify-center gap-4 transition-all relative overflow-hidden"
          >
            <div className="absolute inset-x-0 top-0 h-1 bg-white/30" />
            <Zap className="fill-current animate-bounce" />
            ¡EMPEZAR AVENTURA!
          </motion.button>
          
          <div className="flex gap-4">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => navigate('/auth?mode=login')}
              className="flex-1 py-4 bg-sky-100/20 backdrop-blur-md text-white border-4 border-white/40 rounded-3xl font-black text-lg flex items-center justify-center gap-2 transition-all"
            >
              <LogIn size={20} />
              ENTRAR
            </motion.button>
            <div className="bg-sky-700/40 backdrop-blur-md p-4 rounded-3xl border-4 border-white/20 flex items-center justify-center">
               <Target size={24} className="text-sky-200" />
            </div>
          </div>
        </motion.div>
      </div>

      {/* Decorative Bottom */}
      <div className="absolute bottom-0 left-0 right-0 h-24 flex items-end pointer-events-none overflow-hidden">
         <motion.div 
           animate={{ x: [-20, 20, -20] }}
           transition={{ repeat: Infinity, duration: 10, ease: "linear" }}
           className="w-full h-12 bg-white/20 rounded-t-[4rem] backdrop-blur-sm" 
         />
      </div>
    </div>
  );
};

const FloatingKid = ({ seed, delay, pos, label }: any) => (
  <motion.div
    initial={{ opacity: 0, scale: 0 }}
    animate={{ 
      opacity: 1, 
      scale: 1,
      y: [0, -15, 0],
      rotate: [-3, 3, -3]
    }}
    transition={{ 
      opacity: { delay, duration: 1 },
      scale: { delay, duration: 1, type: 'spring', bounce: 0.5 },
      y: { repeat: Infinity, duration: 3 + delay, ease: "easeInOut" },
      rotate: { repeat: Infinity, duration: 5 + delay, ease: "easeInOut" }
    }}
    className={`absolute ${pos} z-0 flex flex-col items-center gap-2`}
  >
    <div className="bg-white p-3 rounded-[2rem] shadow-xl border-4 border-sky-300">
      <img 
        src={`https://api.dicebear.com/7.x/adventurer/svg?seed=${seed}&backgroundColor=b6e3f4`} 
        alt="Animated kid" 
        className="w-20 h-20"
      />
    </div>
    <div className="bg-sky-600 px-3 py-1 rounded-full shadow-lg border-2 border-white">
      <span className="text-[10px] font-black text-white italic">{label}</span>
    </div>
  </motion.div>
);

export default Onboarding;
