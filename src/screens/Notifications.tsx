import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppContext } from '../contexts/AppContext';
import { motion } from 'motion/react';
import { 
  Bell, 
  ChevronLeft, 
  Timer, 
  MapPin, 
  Trophy, 
  TrendingUp,
  Settings as SettingsIcon
} from 'lucide-react';

const Notifications: React.FC = () => {
  const { user, updateNotificationSettings } = useAppContext();
  const navigate = useNavigate();

  const settings = user?.notificationSettings || {
    general: true,
    activityReminders: true,
    nearbyCreatures: true,
    dailyChallenges: true,
    mascotEvolution: true
  };

  const toggle = (key: keyof typeof settings) => {
    updateNotificationSettings({ [key]: !settings[key] });
  };

  return (
    <div className="p-6 pb-24 bg-sky-50 min-h-screen">
      <div className="flex items-center gap-4 mb-10">
        <button 
          onClick={() => navigate(-1)}
          className="p-3 bg-white rounded-2xl shadow-sm text-sky-600 active:scale-95 transition-transform"
        >
          <ChevronLeft size={24} />
        </button>
        <div>
          <h2 className="text-sky-600 text-[10px] font-black uppercase tracking-widest mb-1 italic">Personalizar</h2>
          <h1 className="text-3xl font-black text-slate-800 tracking-tighter uppercase italic">NOTIFICACIONES</h1>
        </div>
      </div>

      <div className="space-y-4">
        <NotificationToggle 
          icon={<SettingsIcon size={22} />}
          label="Notificaciones Generales"
          description="Permitir avisos importantes de la plataforma"
          active={settings.general}
          onToggle={() => toggle('general')}
          color="bg-sky-500"
        />

        <div className="h-px bg-slate-200 my-6 mx-4" />

        <NotificationToggle 
          icon={<Timer size={22} />}
          label="Recordatorios de Actividad"
          description="Te avisaremos si llevas mucho tiempo sentado"
          active={settings.activityReminders}
          onToggle={() => toggle('activityReminders')}
          color="bg-rose-500"
        />

        <NotificationToggle 
          icon={<MapPin size={22} />}
          label="Criaturas Cercanas"
          description="Avisa cuando hay seres capturables cerca"
          active={settings.nearbyCreatures}
          onToggle={() => toggle('nearbyCreatures')}
          color="bg-amber-500"
        />

        <NotificationToggle 
          icon={<Trophy size={22} />}
          label="Retos Diarios"
          description="Noticias sobre nuevos retos y misiones"
          active={settings.dailyChallenges}
          onToggle={() => toggle('dailyChallenges')}
          color="bg-emerald-500"
        />

        <NotificationToggle 
          icon={<TrendingUp size={22} />}
          label="Evolución de Mascota"
          description="Avisar cuando tu compañero sube de nivel"
          active={settings.mascotEvolution}
          onToggle={() => toggle('mascotEvolution')}
          color="bg-indigo-500"
        />
      </div>

      <div className="mt-12 p-6 bg-white/50 rounded-[2rem] border-2 border-white/50 border-dashed">
         <div className="flex items-center gap-3 mb-2">
            <Bell size={18} className="text-sky-400" />
            <h4 className="text-sm font-black text-sky-900 uppercase italic">Consejo de Explorador</h4>
         </div>
         <p className="text-xs font-bold text-slate-400 leading-relaxed uppercase tracking-tight italic">
            Mantener los recordatorios activos te ayudará a conseguir más puntos y insignias exclusivas cada semana.
         </p>
      </div>
    </div>
  );
};

interface ToggleProps {
  icon: React.ReactNode;
  label: string;
  description: string;
  active: boolean;
  onToggle: () => void;
  color: string;
}

const NotificationToggle = ({ icon, label, description, active, onToggle, color }: ToggleProps) => (
  <div className="bg-white rounded-3xl p-5 shadow-sm border-2 border-transparent hover:border-sky-100 transition-colors">
    <div className="flex items-center justify-between">
      <div className="flex items-center gap-4">
        <div className={`${active ? color : 'bg-slate-100'} ${active ? 'text-white' : 'text-slate-400'} p-3 rounded-2xl transition-colors`}>
          {icon}
        </div>
        <div className="flex flex-col">
          <span className="text-sm font-black text-slate-700 uppercase tracking-tight leading-none mb-1">{label}</span>
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-tight">{description}</span>
        </div>
      </div>
      
      <button 
        onClick={onToggle}
        className={`w-14 h-8 rounded-full p-1 transition-colors duration-300 relative ${active ? color : 'bg-slate-200'}`}
      >
        <motion.div 
          animate={{ x: active ? 24 : 0 }}
          transition={{ type: "spring", stiffness: 500, damping: 30 }}
          className="w-6 h-6 bg-white rounded-full shadow-md"
        />
      </button>
    </div>
  </div>
);

export default Notifications;
