import React, { Suspense } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppContext } from '../contexts/AppContext';
import { ACHIEVEMENTS } from '../constants';
import { motion } from 'motion/react';
import { Canvas } from '@react-three/fiber';
import { PerspectiveCamera } from '@react-three/drei';
import { 
  Settings as SettingsIcon, 
  User, 
  Bell, 
  Lock, 
  Link as LinkIcon, 
  LogOut, 
  Smartphone,
  ChevronRight,
  Heart,
  PlusCircle
} from 'lucide-react';
import { Character3D } from '../components/character/Character3D';
import { MascotWidget } from '../components/mascot/MascotWidget';
import { ParentalSafetySection } from '../components/ParentalSafetySection';

const Settings: React.FC = () => {
  const { user, setUser, addActivity, earnedAchievements } = useAppContext();
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.clear();
    setUser(null);
    navigate('/');
  };

  const simulateMovement = () => {
    addActivity(1.5, 30);
    alert('Simulado: +1.5km y +30min activos. ¡Has ganado puntos!');
  };

  return (
    <div className="p-6 pb-24 bg-sky-50 min-h-full">
      <div className="flex justify-between items-center mb-10">
        <div>
          <h2 className="text-sky-600 text-xs font-black uppercase tracking-widest mb-1 italic">Preferencias</h2>
          <h1 className="text-4xl font-black text-slate-800 tracking-tighter uppercase italic">AJUSTES</h1>
        </div>
        <div className="bg-white p-4 rounded-full shadow-lg text-sky-600 border-4 border-sky-100 animate-spin-slow">
           <SettingsIcon size={32} />
        </div>
      </div>

      {/* Profile Section */}
      <div className="bg-white rounded-[3rem] p-6 shadow-md border-4 border-white mb-8">
        <div className="flex items-center gap-4 mb-4">
          <div className="w-20 h-20 bg-sky-50 rounded-2xl p-1 overflow-hidden">
             <div className="w-full h-full">
               <Canvas shadows>
                 <PerspectiveCamera makeDefault position={[0, 1.25, 2.5]} fov={40} />
                 <ambientLight intensity={0.8} />
                 <Suspense fallback={null}>
                   <Character3D config={user?.avatarConfig} simplified />
                 </Suspense>
               </Canvas>
             </div>
          </div>
          <div>
            <h3 className="text-xl font-black text-slate-800 uppercase tracking-tight">{user?.avatarName || user?.name}</h3>
            <p className="text-xs font-bold text-slate-400 uppercase italic leading-none">{user?.role} - {user?.school || 'Explorador'}</p>
          </div>
        </div>

        {/* Achievement Preview */}
        <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
          {earnedAchievements.length > 0 ? (
            earnedAchievements.slice(0, 4).map(id => {
              const ach = ACHIEVEMENTS.find(a => a.id === id);
              return (
                <div key={id} className="flex-shrink-0 w-10 h-10 rounded-full bg-amber-50 border-2 border-amber-100 p-1">
                  <img src={ach?.badgeUrl} alt={ach?.title} className="w-full h-full object-contain" />
                </div>
              );
            })
          ) : (
            <p className="text-[10px] font-bold text-slate-300 uppercase italic px-1">Sin insignias aún</p>
          )}
          {earnedAchievements.length > 4 && (
            <div className="flex-shrink-0 w-10 h-10 rounded-full bg-slate-50 border-2 border-slate-100 flex items-center justify-center">
               <span className="text-[10px] font-black text-slate-400">+{earnedAchievements.length - 4}</span>
            </div>
          )}
        </div>

        <button 
          onClick={() => navigate('/challenges')}
          className="w-full py-3 mt-4 bg-sky-50 text-sky-600 rounded-xl font-black text-xs uppercase tracking-widest hover:bg-sky-100 transition-colors"
        >
           Ver todos los logros
        </button>
      </div>

      <div className="mb-8">
        <h2 className="text-sky-600 text-[10px] font-black uppercase tracking-widest mb-3 italic px-6">Tu Compañero</h2>
        <MascotWidget />
      </div>

      {/* Settings List */}
      <div className="space-y-3 mb-8">
        <SettingsItem 
          icon={<Bell size={20} />} 
          label="Notificaciones" 
          onClick={() => navigate('/notifications')} 
        />
        <SettingsItem 
          icon={<Lock size={20} />} 
          label="Privacidad y Seguridad" 
          onClick={() => navigate('/privacy')}
        />
        <SettingsItem 
          icon={<Smartphone size={20} />} 
          label="Vincular Dispositivos" 
          onClick={() => navigate('/devices')}
        />
        <SettingsItem 
          icon={<LinkIcon size={20} />} 
          label="Conexiones Escolares" 
          onClick={() => navigate('/school-connection')}
        />
      </div>

      {/* Debug / Prototyping Section */}
      <div className="bg-amber-600 p-6 rounded-[2.5rem] text-white shadow-xl mb-8">
         <div className="flex items-center gap-3 mb-4">
            <PlusCircle size={24} className="text-amber-300" />
            <h4 className="font-black uppercase tracking-tight italic">Panel de Pruebas</h4>
         </div>
         <p className="text-xs font-bold opacity-80 mb-6 leading-relaxed uppercase">
            Usa este botón para simular actividad física y capturas sin salir de casa (solo para demostración).
         </p>
         <button 
          onClick={simulateMovement}
          className="w-full py-4 bg-white text-amber-600 rounded-2xl font-black uppercase text-lg shadow-lg active:scale-95 transition-transform"
         >
            SIMULAR 1.5 KM
         </button>
      </div>

      {/* OMS Smart Messages */}
      <div className="bg-rose-50 border-4 border-rose-100 p-6 rounded-[2.5rem] mb-8">
        <div className="flex items-center gap-3 mb-4">
          <Heart size={20} className="text-rose-600" />
          <h4 className="font-black uppercase tracking-tight text-rose-800 text-sm italic">Mensajes de Salud</h4>
        </div>
        <div className="bg-white p-4 rounded-2xl border border-rose-200">
          <p className="text-xs font-black text-rose-600 leading-tight uppercase italic mb-1">
            Recomendación Inteligente:
          </p>
          <p className="text-xs font-bold text-slate-600 leading-relaxed italic">
            "{user?.name}, hoy estás cerca de tu récord semanal. ¡Solo necesitas 15 minutos más de juego activo para superarlo!"
          </p>
        </div>
      </div>

      <ParentalSafetySection />

      {/* Logout */}
      <button 
        onClick={handleLogout}
        className="w-full py-5 bg-slate-800 text-white rounded-[2rem] font-black uppercase text-xl shadow-xl flex items-center justify-center gap-3 active:scale-95 transition-transform"
      >
        <LogOut size={24} /> SALIR
      </button>

      <p className="text-center mt-8 text-[10px] font-black text-slate-300 uppercase tracking-[0.2em]">
        Active Kids v1.0.0
      </p>
    </div>
  );
};

const SettingsItem = ({ icon, label, onClick }: any) => (
  <button 
    onClick={onClick}
    className="w-full flex items-center justify-between p-5 bg-white rounded-[1.5rem] shadow-sm active:scale-[0.99] transition-transform"
  >
     <div className="flex items-center gap-4">
        <div className="text-sky-500 bg-sky-50 p-2 rounded-xl">
           {icon}
        </div>
        <span className="text-sm font-black text-slate-700 uppercase tracking-tight">{label}</span>
     </div>
     <ChevronRight size={20} className="text-slate-300" />
  </button>
);

export default Settings;
