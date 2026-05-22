import React, { Suspense } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppContext } from '../contexts/AppContext';
import { motion } from 'motion/react';
import { Canvas } from '@react-three/fiber';
import { Float, ContactShadows, PerspectiveCamera } from '@react-three/drei';
import { Sword, Trophy, Target, FileText, Zap, Map as MapIcon, Footprints } from 'lucide-react';

import { Character3D } from '../components/character/Character3D';
import { MascotWidget } from '../components/mascot/MascotWidget';

const DashboardCharacter = ({ config }: any) => {
  return (
    <Canvas shadows className="w-full h-full">
      <PerspectiveCamera makeDefault position={[0, 1.25, 2.5]} fov={40} />
      <ambientLight intensity={0.8} />
      <spotLight position={[5, 10, 5]} intensity={1} />
      <Suspense fallback={null}>
        <Character3D config={config} simplified />
        <ContactShadows position={[0, -0.8, 0]} opacity={0.3} scale={5} blur={3} />
      </Suspense>
    </Canvas>
  );
};

const Dashboard: React.FC = () => {
  const { user, activityLogs } = useAppContext();
  const navigate = useNavigate();

  const today = new Date().toISOString().split('T')[0];
  const todayActivity = activityLogs.find(l => l.date === today) || { km: 0, minutes: 0 };

  return (
    <div className="p-6 pb-24 space-y-6 bg-sky-50 min-h-screen font-sans">
      {/* Header / Profile Card */}
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-[3.5rem] p-8 shadow-[0_30px_60px_rgba(0,0,0,0.1)] relative overflow-hidden border-b-8 border-sky-600/20"
      >
        {/* Background Decorative Pattern */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-sky-600/5 rounded-full -mr-20 -mt-20 blur-3xl" />
        <div className="absolute bottom-0 left-0 w-40 h-40 bg-yellow-400/10 rounded-full -ml-10 -mb-10 blur-2xl" />

        <div className="flex flex-col items-center text-center relative z-10">
          <div className="relative group mb-6">
            {/* Level Badge Overlay */}
            <div className="absolute -top-4 -right-4 z-20 bg-yellow-400 text-sky-900 w-12 h-12 rounded-2xl flex items-center justify-center font-black italic shadow-xl border-4 border-white rotate-12 group-hover:scale-110 transition-transform">
              {user?.level || 1}
            </div>
            
            {/* Avatar Stage */}
            <div className="w-48 h-48 bg-gradient-to-b from-sky-50 to-sky-100 rounded-[4rem] p-2 shadow-inner border-4 border-white overflow-hidden relative">
               <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.8)_0%,transparent_70%)]" />
               <DashboardCharacter 
                 config={user?.avatarConfig} 
               />
            </div>
            
            {/* Experience Pulse */}
            <div className="absolute -bottom-2 inset-x-0 flex justify-center">
               <div className="bg-white px-4 py-1.5 rounded-2xl shadow-lg border-2 border-sky-100">
                  <span className="text-[10px] font-black text-sky-600 uppercase tracking-widest">{user?.points || 0} XP ACUMULADO</span>
               </div>
            </div>
          </div>

          <h2 className="text-4xl font-black italic tracking-tighter uppercase leading-none drop-shadow-sm text-sky-900 mb-6">
            {user?.avatarName || user?.name}
          </h2>

          {/* Progress Section */}
          <div className="w-full space-y-3 px-4">
            <div className="flex justify-between items-end">
              <div className="flex flex-col items-start">
                <span className="text-[10px] font-black uppercase text-slate-400 tracking-widest">Nivel de Héroe</span>
                <span className="text-sm font-black text-sky-600 uppercase italic">Progreso {((user?.points || 0) % 1000 / 10).toFixed(0)}%</span>
              </div>
              <span className="text-xs font-bold text-slate-400 font-mono">{(user?.points || 0) % 1000} / 1000 XP</span>
            </div>
            
            <div className="h-5 w-full bg-slate-100 rounded-full overflow-hidden p-1 shadow-inner">
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: `${(user?.points || 0) % 1000 / 10}%` }}
                className="h-full bg-gradient-to-r from-sky-400 via-sky-500 to-indigo-600 rounded-full relative shadow-[0_0_15px_rgba(14,165,233,0.4)]"
              >
                <div className="absolute inset-0 bg-[linear-gradient(45deg,rgba(255,255,255,0.2)_25%,transparent_25%,transparent_50%,rgba(255,255,255,0.2)_50%,rgba(255,255,255,0.2)_75%,transparent_75%,transparent)] bg-[length:1.5rem_1.5rem] animate-shimmer" />
              </motion.div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Primary Action */}
      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        onClick={() => navigate('/capture')}
        className="w-full bg-orange-500 p-8 rounded-[3rem] text-white shadow-2xl flex items-center justify-between group relative overflow-hidden"
      >
        <div className="absolute inset-0 bg-gradient-to-r from-orange-400 to-orange-600 opacity-50" />
        <div className="relative z-10 text-left">
          <h3 className="text-3xl font-black mb-1 tracking-tighter">¡SALIR A MOVERTE!</h3>
          <p className="text-orange-100 font-bold text-sm uppercase italic">Criaturas cerca: 3</p>
        </div>
        <MapIcon size={48} className="relative z-10 text-white animate-bounce-slow" />
      </motion.button>

      {/* Activity Summary */}
      <div className="grid grid-cols-2 gap-4">
        <StatCard 
          icon={<Footprints className="text-emerald-500" />} 
          label="KM HOY" 
          value={todayActivity.km.toFixed(1)} 
          unit="km"
          color="emerald"
        />
        <StatCard 
          icon={<Zap className="text-yellow-500" />} 
          label="MINUTOS" 
          value={todayActivity.minutes.toString()} 
          unit="min"
          color="yellow"
        />
      </div>

      <MascotWidget />
      
      {/* Quick Links Grid */}
      <div className="grid grid-cols-2 gap-4">
        <QuickLink 
          onClick={() => navigate('/collection')}
          icon={<Sword className="text-indigo-600" />} 
          label="Mis Criaturas" 
          bg="bg-indigo-50"
        />
        <QuickLink 
          onClick={() => navigate('/ranking')}
          icon={<Trophy className="text-amber-600" />} 
          label="Ranking" 
          bg="bg-amber-50"
        />
        <QuickLink 
          onClick={() => navigate('/challenges')}
          icon={<Target className="text-rose-600" />} 
          label="Retos" 
          bg="bg-rose-50"
        />
        <QuickLink 
          onClick={() => navigate('/reports')}
          icon={<FileText className="text-emerald-600" />} 
          label="Mi Informe" 
          bg="bg-emerald-50"
        />
      </div>
    </div>
  );
};

const StatCard = ({ icon, label, value, unit, color }: any) => (
  <div className={`bg-white p-5 rounded-[2.5rem] border-4 border-slate-50 shadow-md`}>
    <div className="flex items-center gap-2 mb-2">
      {icon}
      <span className="text-[10px] font-black uppercase text-slate-400 tracking-wider font-mono">{label}</span>
    </div>
    <div className="flex items-baseline gap-1">
      <span className="text-3xl font-black text-slate-800 tracking-tighter">{value}</span>
      <span className="text-xs font-bold text-slate-400 uppercase">{unit}</span>
    </div>
  </div>
);

const QuickLink = ({ icon, label, bg, onClick }: any) => (
  <button 
    onClick={onClick}
    className={`${bg} p-4 rounded-[2rem] flex items-center gap-3 active:scale-95 transition-transform text-left border border-white`}
  >
    <div className="bg-white p-2.5 rounded-2xl shadow-sm">
      {icon}
    </div>
    <span className="text-xs font-black uppercase tracking-tight text-slate-700">{label}</span>
  </button>
);

export default Dashboard;
