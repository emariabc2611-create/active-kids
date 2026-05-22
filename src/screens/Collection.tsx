import React from 'react';
import { useAppContext } from '../contexts/AppContext';
import { CREATURES } from '../constants';
import { motion } from 'motion/react';
import { Lock, Sword, Info, Zap } from 'lucide-react';

const Collection: React.FC = () => {
  const { capturedCreatures } = useAppContext();

  return (
    <div className="p-6 pb-24">
      <div className="flex justify-between items-end mb-8">
        <div>
          <h2 className="text-sky-600 text-xs font-black uppercase tracking-widest mb-1 italic">Tus hallazgos</h2>
          <h1 className="text-4xl font-black text-slate-800 tracking-tighter">COLECCIÓN</h1>
        </div>
        <div className="bg-sky-100 px-4 py-2 rounded-2xl flex flex-col items-end">
           <span className="text-[10px] font-black text-sky-600 uppercase">Completado</span>
           <span className="text-lg font-black text-sky-800 tracking-tighter leading-none">
              {capturedCreatures.length} / {CREATURES.length}
           </span>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        {CREATURES.map((creature, index) => {
          const isCaptured = capturedCreatures.includes(creature.id);
          
          return (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              key={creature.id}
              className={`relative overflow-hidden rounded-[2.5rem] p-5 border-4 transition-all ${
                isCaptured 
                  ? 'bg-white border-sky-100 shadow-md' 
                  : 'bg-slate-100 border-slate-200 grayscale opacity-60'
              }`}
            >
              {!isCaptured && (
                <div className="absolute inset-0 flex items-center justify-center z-10 bg-slate-100/40 backdrop-blur-[2px]">
                   <div className="bg-slate-200 p-4 rounded-full">
                     <Lock size={32} className="text-slate-400" />
                   </div>
                </div>
              )}

              <div className="flex flex-col items-center text-center">
                <div className={`p-3 rounded-full mb-4 ${isCaptured ? 'bg-sky-50' : 'bg-slate-200'}`}>
                   <img 
                    src={creature.imageUrl} 
                    alt={creature.name} 
                    className={`w-20 h-20 ${isCaptured ? 'animate-pulse-slow' : ''}`} 
                  />
                </div>

                <div className="space-y-1">
                  <span className={`text-[8px] font-black uppercase px-2 py-0.5 rounded-full ${
                    creature.rarity === 'common' ? 'bg-slate-100 text-slate-500' :
                    creature.rarity === 'uncommon' ? 'bg-emerald-100 text-emerald-600' :
                    creature.rarity === 'rare' ? 'bg-sky-100 text-sky-600' :
                    creature.rarity === 'epic' ? 'bg-purple-100 text-purple-600' :
                    'bg-amber-100 text-amber-600'
                  }`}>
                    {creature.rarity}
                  </span>
                  
                  <h3 className="font-black text-slate-800 text-sm uppercase truncate w-full">
                    {isCaptured ? creature.name : '???'}
                  </h3>
                  
                  {isCaptured && (
                    <div className="flex items-center justify-center gap-1 text-[10px] font-bold text-slate-400">
                      <Zap size={10} className="text-yellow-500" />
                      <span>{creature.points} Poder</span>
                    </div>
                  )}
                </div>
              </div>

              {isCaptured && (
                <div className="absolute top-2 right-2">
                   <div className="bg-sky-500 p-1.5 rounded-xl shadow-sm">
                      <Sword size={14} className="text-white" />
                   </div>
                </div>
              )}
            </motion.div>
          );
        })}
      </div>

      {/* Rarity Info */}
      <div className="mt-8 bg-sky-600 p-6 rounded-[2.5rem] text-white">
         <div className="flex items-center gap-3 mb-2">
            <Info size={20} className="text-sky-300" />
            <h4 className="font-black uppercase tracking-tight italic">Consejo Pro</h4>
         </div>
         <p className="text-sm font-bold opacity-90 leading-relaxed italic">
           ¡Sigue moviéndote para encontrar criaturas de rareza épica o legendaria! Suelen aparecer en parques grandes o tras caminar más de 2km en un día.
         </p>
      </div>
    </div>
  );
};

export default Collection;
