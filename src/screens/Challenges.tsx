import React from 'react';
import { useAppContext } from '../contexts/AppContext';
import { CHALLENGES, ACHIEVEMENTS } from '../constants';
import { motion, AnimatePresence } from 'motion/react';
import { Target, Trophy, CheckCircle2, ChevronRight, Zap, Map as MapIcon, Clock } from 'lucide-react';

const Challenges: React.FC = () => {
  const { user, activityLogs, earnedAchievements } = useAppContext();
  const today = new Date().toISOString().split('T')[0];
  const todayActivity = activityLogs.find(l => l.date === today) || { km: 0, minutes: 0 };

  return (
    <div className="p-6 pb-24 bg-sky-50 min-h-full">
      <div className="flex flex-col mb-8">
        <h2 className="text-sky-600 text-xs font-black uppercase tracking-widest mb-1 italic">Misiones Especiales</h2>
        <h1 className="text-4xl font-black text-slate-800 tracking-tighter uppercase italic">RETOS</h1>
      </div>

      {/* Daily/Weekly Tabs Section */}
      <section className="mb-10 space-y-6">
        <h3 className="text-slate-800 font-black text-xs uppercase tracking-widest flex items-center gap-2">
           <Zap size={16} className="text-yellow-500" /> RETOS ACTIVOS
        </h3>
        
        {CHALLENGES.map((challenge, index) => {
          const progress = challenge.targetKm > 0 
            ? (todayActivity.km / challenge.targetKm) * 100 
            : (todayActivity.minutes / challenge.targetMinutes) * 100;
          const isDone = progress >= 100;

          return (
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              key={challenge.id}
              className="bg-white rounded-[2.5rem] p-6 shadow-md border-4 border-white overflow-hidden relative"
            >
              <div className="flex justify-between items-start mb-4 relative z-10">
                <div className="bg-sky-50 p-3 rounded-2xl">
                   {challenge.targetKm > 0 ? <MapIcon className="text-sky-600" size={24} /> : <Clock className="text-sky-600" size={24} />}
                </div>
                <div className="bg-emerald-50 text-emerald-600 px-3 py-1 rounded-full text-[10px] font-black uppercase italic">
                   +{challenge.pointsReward} PT
                </div>
              </div>

              <div className="relative z-10">
                <h4 className="font-black text-xl text-slate-800 uppercase tracking-tighter leading-none mb-1">
                  {challenge.title}
                </h4>
                <p className="text-slate-400 font-bold text-[11px] uppercase tracking-wide mb-6">
                  {challenge.description}
                </p>

                {/* Progress Bar */}
                <div className="space-y-2">
                   <div className="flex justify-between text-[10px] font-black uppercase text-slate-400 italic">
                      <span>{isDone ? '¡COMPLETO!' : 'En progreso'}</span>
                      <span>{Math.round(Math.min(progress, 100))}%</span>
                   </div>
                   <div className="h-4 w-full bg-slate-100 rounded-full overflow-hidden border border-slate-50 p-1">
                      <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: `${Math.min(progress, 100)}%` }}
                        className={`h-full rounded-full ${isDone ? 'bg-emerald-500' : 'bg-sky-500'} shadow-sm`}
                      />
                   </div>
                </div>
              </div>

              {isDone && (
                <div className="absolute inset-0 bg-emerald-500/10 flex items-center justify-center backdrop-blur-[1px] z-20">
                   <motion.div 
                    initial={{ scale: 0 }} 
                    animate={{ scale: 1 }} 
                    className="bg-white p-2 rounded-full shadow-lg"
                   >
                     <CheckCircle2 size={40} className="text-emerald-500" />
                   </motion.div>
                </div>
              )}
            </motion.div>
          );
        })}
      </section>

      {/* Achievement Badges Section (Latest User Request) */}
      <section className="space-y-6">
        <h3 className="text-slate-800 font-black text-xs uppercase tracking-widest flex items-center gap-2">
           <Trophy size={16} className="text-amber-500" /> LOGROS E INSIGNIAS
        </h3>

        <div className="grid grid-cols-2 gap-4">
          {ACHIEVEMENTS.map((achievement, index) => {
            const isEarned = earnedAchievements.includes(achievement.id);

            return (
              <motion.div
                key={achievement.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.05 }}
                className={`flex flex-col items-center text-center bg-white p-5 rounded-[2.5rem] shadow-sm border-2 transition-all ${
                  isEarned ? 'border-amber-100' : 'border-slate-100 opacity-40 grayscale'
                }`}
              >
                <div className={`w-20 h-20 rounded-full p-3 mb-4 flex items-center justify-center border-4 ${
                  isEarned ? 'bg-amber-50 border-amber-200' : 'bg-slate-50 border-slate-200'
                }`}>
                   <img src={achievement.badgeUrl} alt={achievement.title} className="w-full h-full object-contain" />
                </div>

                <div className="space-y-1">
                   <h5 className="font-black text-slate-800 text-xs uppercase truncate w-full tracking-tight">
                     {achievement.title}
                   </h5>
                   <p className="text-[8px] font-bold text-slate-400 leading-tight uppercase px-1">
                     {achievement.description}
                   </p>
                </div>
                
                {isEarned && (
                  <div className="mt-3 bg-amber-100 text-amber-600 text-[10px] font-black px-2 py-0.5 rounded-full uppercase">
                     +{achievement.pointsReward} PT
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>
      </section>
    </div>
  );
};

export default Challenges;
