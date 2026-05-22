import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppContext } from '../contexts/AppContext';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Lock, 
  ChevronLeft, 
  MapPin, 
  Activity, 
  Users, 
  School,
  ShieldCheck,
  Trash2,
  AlertCircle
} from 'lucide-react';

const Privacy: React.FC = () => {
  const { user, updatePrivacySettings, setUser } = useAppContext();
  const navigate = useNavigate();
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  const settings = user?.privacySettings || {
    shareLocation: true,
    saveActivity: true,
    showInRankings: true,
    schoolConnections: true
  };

  const toggle = (key: keyof typeof settings) => {
    updatePrivacySettings({ [key]: !settings[key] });
  };

  const handleDeleteData = () => {
    // In a real app this would call an API, here we just reset local state
    if (user) {
      setUser({
        ...user,
        points: 0,
        level: 1,
        totalKm: 0,
        totalMinutes: 0
      });
    }
    setShowDeleteConfirm(false);
    navigate('/dashboard');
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
          <h2 className="text-sky-600 text-[10px] font-black uppercase tracking-widest mb-1 italic">Seguridad</h2>
          <h1 className="text-3xl font-black text-slate-800 tracking-tighter uppercase italic">PRIVACIDAD</h1>
        </div>
      </div>

      <div className="bg-white/80 backdrop-blur-sm rounded-[2.5rem] p-6 mb-8 border-2 border-white shadow-sm">
        <div className="flex items-start gap-4">
          <div className="bg-sky-100 p-3 rounded-2xl text-sky-600">
            <ShieldCheck size={24} />
          </div>
          <div>
            <h3 className="text-sm font-black text-sky-900 uppercase italic mb-1">Tu Seguridad es lo Primero</h3>
            <p className="text-xs font-bold text-slate-500 leading-relaxed uppercase tracking-tight italic">
              Protegemos tus datos para que solo tú y tus padres podáis ver vuestro progreso. Nunca compartimos tu información personal con desconocidos.
            </p>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <PrivacyToggle 
          icon={<MapPin size={22} />}
          label="Compartir Ubicación"
          description="Necesario para encontrar criaturas cerca"
          active={settings.shareLocation}
          onToggle={() => toggle('shareLocation')}
          color="bg-sky-500"
        />

        <PrivacyToggle 
          icon={<Activity size={22} />}
          label="Guardar Actividad"
          description="Registra tus pasos y ejercicio diario"
          active={settings.saveActivity}
          onToggle={() => toggle('saveActivity')}
          color="bg-rose-500"
        />

        <PrivacyToggle 
          icon={<Users size={22} />}
          label="Visible en Rankings"
          description="Aparece en la tabla de los mejores héroes"
          active={settings.showInRankings}
          onToggle={() => toggle('showInRankings')}
          color="bg-amber-500"
        />

        <PrivacyToggle 
          icon={<School size={22} />}
          label="Conexiones Escolares"
          description="Permitir que tu profesor vea tu progreso"
          active={settings.schoolConnections}
          onToggle={() => toggle('schoolConnections')}
          color="bg-indigo-500"
        />
      </div>

      <div className="mt-12 pt-8 border-t-2 border-slate-200">
        <button 
          onClick={() => setShowDeleteConfirm(true)}
          className="w-full flex items-center justify-center gap-3 p-5 bg-white border-2 border-rose-100 text-rose-500 rounded-[2rem] font-black uppercase italic tracking-tighter hover:bg-rose-50 active:scale-95 transition-all shadow-sm"
        >
          <Trash2 size={20} />
          Borrar mis datos de actividad
        </button>
      </div>

      {/* Delete Confirmation Modal */}
      <AnimatePresence>
        {showDeleteConfirm && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-6">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowDeleteConfirm(false)}
              className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="bg-white rounded-[3rem] p-8 w-full max-w-sm relative z-10 shadow-2xl text-center"
            >
              <div className="w-16 h-16 bg-rose-100 text-rose-500 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <AlertCircle size={32} />
              </div>
              <h3 className="text-2xl font-black text-slate-800 uppercase italic tracking-tighter mb-4">¿Estás seguro?</h3>
              <p className="text-slate-500 font-bold text-sm uppercase tracking-tight mb-8">
                Esto borrará todo tu progreso de pasos, XP y nivel. ¡No podrás recuperarlo!
              </p>
              <div className="space-y-3">
                <button 
                  onClick={handleDeleteData}
                  className="w-full p-4 bg-rose-500 text-white rounded-2xl font-black uppercase italic shadow-lg shadow-rose-200 active:scale-95 transition-transform"
                >
                  Sí, borrar datos
                </button>
                <button 
                  onClick={() => setShowDeleteConfirm(false)}
                  className="w-full p-4 bg-slate-100 text-slate-500 rounded-2xl font-black uppercase italic active:scale-95 transition-transform"
                >
                  Cancelar
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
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

const PrivacyToggle = ({ icon, label, description, active, onToggle, color }: ToggleProps) => (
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

export default Privacy;
