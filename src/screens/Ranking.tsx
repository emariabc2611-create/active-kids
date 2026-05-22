import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Trophy, Medal, User, Users, School, ChevronRight } from 'lucide-react';
import { useAppContext } from '../contexts/AppContext';

const Ranking: React.FC = () => {
  const { user } = useAppContext();
  const [tab, setTab] = useState<'individual' | 'clase' | 'colegio'>('individual');

  const rankings = {
    individual: [
      { name: 'Maria G.', points: 12500, level: 12, avatar: 'https://api.dicebear.com/7.x/adventurer/svg?seed=maria' },
      { name: user?.avatarName || 'Tu (Aventurero)', points: user?.points || 8400, level: user?.level || 8, avatar: 'https://api.dicebear.com/7.x/adventurer/svg?seed=you', isUser: true },
      { name: 'Carlos R.', points: 7900, level: 7, avatar: 'https://api.dicebear.com/7.x/adventurer/svg?seed=carlos' },
      { name: 'Ana P.', points: 6200, level: 6, avatar: 'https://api.dicebear.com/7.x/adventurer/svg?seed=ana' },
      { name: 'Pau L.', points: 5800, level: 5, avatar: 'https://api.dicebear.com/7.x/adventurer/svg?seed=pau' },
    ],
    clase: [
      { name: '5º Primaria A', points: 45000, school: 'CEIP El Realejo' },
      { name: '5º Primaria B', points: 38000, school: 'CEIP El Realejo' },
      { name: '4º Primaria C', points: 32000, school: 'CEIP El Realejo' },
    ],
    colegio: [
      { name: 'CEIP El Realejo', points: 154000, city: 'Granada' },
      { name: 'Colegio Sierra Nevada', points: 142000, city: 'Granada' },
      { name: 'CEIP Genil', points: 98000, city: 'Granada' },
    ]
  };

  return (
    <div className="p-6 pb-24 bg-sky-50 min-h-full">
      <div className="flex flex-col mb-8 p-1">
        <h2 className="text-sky-600 text-xs font-black uppercase tracking-widest mb-1 italic">Competencia Amistosa</h2>
        <h1 className="text-4xl font-black text-slate-800 tracking-tighter uppercase italic">Líderes</h1>
      </div>

      {/* Tabs */}
      <div className="bg-white p-1.5 rounded-[2rem] flex gap-1 mb-8 shadow-md border-2 border-sky-100">
        <TabButton active={tab === 'individual'} onClick={() => setTab('individual')} icon={<User size={18} />} label="Individual" />
        <TabButton active={tab === 'clase'} onClick={() => setTab('clase')} icon={<Users size={18} />} label="Clase" />
        <TabButton active={tab === 'colegio'} onClick={() => setTab('colegio')} icon={<School size={18} />} label="Cole" />
      </div>

      {/* Top 3 Podiums (Visual) */}
      <div className="flex items-end justify-center gap-2 mb-10 mt-4 px-4 h-48">
         <PodiumItem rank={2} item={rankings[tab][1]} />
         <PodiumItem rank={1} item={rankings[tab][0]} primary />
         <PodiumItem rank={3} item={rankings[tab][2]} />
      </div>

      {/* List */}
      <div className="space-y-3">
        <AnimatePresence mode="wait">
          <motion.div
            key={tab}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-3"
          >
            {rankings[tab].map((item: any, i: number) => (
              <div 
                key={i} 
                className={`flex items-center gap-4 p-5 rounded-[2rem] transition-all border-4 shadow-sm ${
                  item.isUser ? 'bg-sky-600 border-sky-400 text-white' : 'bg-white border-white text-slate-800'
                }`}
              >
                <span className={`text-xl font-black w-8 text-center italic ${item.isUser ? 'text-white' : 'text-sky-400'}`}>
                  #{i + 1}
                </span>
                
                {item.avatar && (
                  <div className="w-12 h-12 rounded-full overflow-hidden bg-sky-50 border-2 border-white/50 p-1">
                    <img src={item.avatar} alt="Avatar" className="w-full h-full object-contain" />
                  </div>
                )}
                
                <div className="flex-1">
                  <h4 className="font-black text-lg tracking-tight truncate uppercase leading-none">{item.name}</h4>
                  <p className={`text-[10px] font-bold uppercase tracking-widest ${item.isUser ? 'text-sky-200' : 'text-slate-400'}`}>
                    {item.school || item.city || `Nivel ${item.level}`}
                  </p>
                </div>

                <div className="text-right">
                   <p className="text-xl font-black tabular-nums tracking-tighter leading-none">{item.points.toLocaleString()}</p>
                   <p className={`text-[8px] font-black uppercase ${item.isUser ? 'text-sky-200' : 'text-sky-500'}`}>PUNTOS</p>
                </div>
              </div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
};

const TabButton = ({ active, onClick, icon, label }: any) => (
  <button
    onClick={onClick}
    className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-[1.5rem] text-[10px] font-black uppercase transition-all tracking-wider ${
      active ? 'bg-sky-600 text-white shadow-lg' : 'text-sky-400 hover:text-sky-500'
    }`}
  >
    {icon}
    <span>{label}</span>
  </button>
);

const PodiumItem = ({ rank, item, primary }: any) => {
  if (!item) return <div className="flex-1" />;
  return (
    <motion.div 
      initial={{ y: 50, opacity: 0 }} 
      animate={{ y: 0, opacity: 1 }}
      className={`flex-1 flex flex-col items-center ${primary ? 'z-10' : ''}`}
    >
      <div className={`relative mb-2 ${primary ? 'scale-125' : 'scale-100'}`}>
         <div className={`w-16 h-16 rounded-full overflow-hidden border-4 bg-white ${
           rank === 1 ? 'border-yellow-400 shadow-[0_0_20px_rgba(251,191,36,0.5)]' :
           rank === 2 ? 'border-slate-300 shadow-md' : 'border-orange-300 shadow-sm'
         } flex items-center justify-center p-1`}>
            {item.avatar ? (
              <img src={item.avatar} alt="Avatar" className="w-full h-full object-contain" />
            ) : (
               <div className={`w-full h-full flex items-center justify-center text-xl font-black ${rank === 1 ? 'text-yellow-400' : 'text-slate-400'}`}>
                  {item.name[0]}
               </div>
            )}
         </div>
         <div className={`absolute -bottom-1 -right-1 w-6 h-6 rounded-full flex items-center justify-center border-2 border-white shadow-lg ${
            rank === 1 ? 'bg-yellow-400' : rank === 2 ? 'bg-slate-300' : 'bg-orange-300'
         }`}>
            <span className="text-[10px] font-black text-white">{rank}</span>
         </div>
      </div>
      <div className={`text-center w-full truncate px-1`}>
         <p className="text-[10px] font-black text-slate-800 uppercase tracking-tighter truncate">{item.name}</p>
         <p className="text-[8px] font-black text-sky-600 uppercase tracking-widest">{item.points.toLocaleString()} PT</p>
      </div>
      <div className={`w-full ${primary ? 'h-24 bg-yellow-400/20' : rank === 2 ? 'h-16 bg-slate-400/10' : 'h-12 bg-orange-400/10'} mt-2 rounded-t-2xl border-t-4 ${
        rank === 1 ? 'border-yellow-400' : rank === 2 ? 'border-slate-400' : 'border-orange-400'
      }`} />
    </motion.div>
  );
};

export default Ranking;
