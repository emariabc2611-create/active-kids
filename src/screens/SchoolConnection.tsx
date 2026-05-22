import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppContext } from '../contexts/AppContext';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ChevronLeft, 
  School, 
  Users, 
  Trophy, 
  ArrowRight, 
  CheckCircle2, 
  XCircle,
  Hash,
  Star,
  Zap,
  Info
} from 'lucide-react';

const SchoolConnection: React.FC = () => {
  const { user, joinClass, leaveClass } = useAppContext();
  const navigate = useNavigate();
  const [classCode, setClassCode] = useState('');
  const [isJoining, setIsJoining] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleJoin = (e: React.FormEvent) => {
    e.preventDefault();
    if (classCode.length < 5) {
      setError('El código debe tener al menos 5 caracteres');
      return;
    }

    setIsJoining(true);
    setError(null);

    // Simulate class finding process
    setTimeout(() => {
      // Logic for demo: code "HEROE" or "CLASE" are valid
      if (classCode.toUpperCase() === 'HEROE' || classCode.toUpperCase() === 'CLASE' || classCode.length === 6) {
        joinClass(classCode.toUpperCase(), 'Colegio San José', '5º de Primaria - Grupo B');
        setIsJoining(false);
        setShowSuccess(true);
        setTimeout(() => setShowSuccess(false), 3000);
      } else {
        setError('Código de clase no encontrado. Revisa que esté bien escrito.');
        setIsJoining(false);
      }
    }, 1500);
  };

  const handleLeave = () => {
    if (window.confirm('¿Estás seguro de que quieres salir de tu clase actual? Dejarás de ver los retos grupales.')) {
      leaveClass();
    }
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
          <h2 className="text-sky-600 text-[10px] font-black uppercase tracking-widest mb-1 italic">Conectar</h2>
          <h1 className="text-3xl font-black text-slate-800 tracking-tighter uppercase italic">CONEXIONES ESCOLARES</h1>
        </div>
      </div>

      {!user?.classId ? (
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-6"
        >
          <div className="bg-white rounded-[2.5rem] p-8 shadow-sm border-2 border-transparent">
            <div className="w-16 h-16 bg-sky-100 text-sky-600 rounded-2xl flex items-center justify-center mb-6">
              <School size={32} />
            </div>
            <h3 className="text-xl font-black text-slate-800 uppercase italic tracking-tighter mb-2">¡Únete a tu clase!</h3>
            <p className="text-xs font-bold text-slate-400 uppercase tracking-tight leading-relaxed mb-8">
              Introduce el código que te haya dado tu profesor para competir con tus compañeros y participar en retos escolares.
            </p>

            <form onSubmit={handleJoin} className="space-y-4">
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400">
                  <Hash size={18} />
                </div>
                <input 
                  type="text"
                  value={classCode}
                  onChange={(e) => setClassCode(e.target.value)}
                  placeholder="CÓDIGO DE CLASE"
                  className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl py-4 pl-12 pr-4 font-black uppercase italic tracking-widest text-slate-700 placeholder:text-slate-300 focus:border-sky-300 outline-none transition-all"
                  maxLength={10}
                />
              </div>

              {error && (
                <motion.div 
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="flex items-center gap-2 text-rose-500 text-[10px] font-black uppercase italic px-2"
                >
                  <XCircle size={14} />
                  {error}
                </motion.div>
              )}

              <button 
                type="submit"
                disabled={isJoining || !classCode}
                className={`w-full py-4 rounded-2xl font-black uppercase italic tracking-widest transition-all active:scale-95 flex items-center justify-center gap-2 ${isJoining || !classCode ? 'bg-slate-100 text-slate-400' : 'bg-sky-600 text-white shadow-lg shadow-sky-200'}`}
              >
                {isJoining ? (
                  <div className="w-5 h-5 border-2 border-slate-400 border-t-transparent rounded-full animate-spin" />
                ) : (
                  <>
                    <Zap size={18} />
                    Unirse a la clase
                  </>
                )}
              </button>
            </form>
          </div>

          <div className="grid grid-cols-1 gap-4">
             <BenefitCard 
               icon={<Trophy size={20} className="text-amber-500" />}
               title="Retos de Clase"
               desc="Participa en misiones especiales solo para tu cole."
             />
             <BenefitCard 
               icon={<Users size={20} className="text-emerald-500" />}
               title="Ranking Grupal"
               desc="Mira quién es el corredor más rápido de tu clase."
             />
             <BenefitCard 
               icon={<Star size={20} className="text-indigo-500" />}
               title="Insignias Únicas"
               desc="Gana medallas que solo los estudiantes pueden tener."
             />
          </div>
        </motion.div>
      ) : (
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="space-y-6"
        >
          <div className="bg-gradient-to-br from-white to-sky-50 rounded-[2.5rem] p-8 shadow-sm border-2 border-sky-200 relative overflow-hidden">
             <div className="absolute -top-6 -right-6 text-sky-100 opacity-20">
               <School size={150} />
             </div>
             
             <div className="relative z-10">
                <div className="inline-flex items-center gap-2 bg-sky-500 text-white px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest mb-4 italic">
                  <CheckCircle2 size={12} />
                  Conectado
                </div>
                
                <h3 className="text-2xl font-black text-slate-800 uppercase italic tracking-tighter leading-none mb-2">
                  {user.school || 'Tu Colegio'}
                </h3>
                <p className="text-sky-600 font-black uppercase italic tracking-tighter mb-8 bg-sky-100/50 inline-block px-3 py-1 rounded-lg">
                  {user.grade || 'Tu Clase'}
                </p>

                <div className="space-y-3 mb-8">
                   <div className="flex items-center gap-3 text-slate-500">
                      <div className="w-8 h-8 rounded-xl bg-white border border-slate-100 flex items-center justify-center">
                        <Hash size={16} />
                      </div>
                      <span className="text-[10px] font-bold uppercase tracking-widest italic">Código: {user.classId}</span>
                   </div>
                   <div className="flex items-center gap-3 text-slate-500">
                      <div className="w-8 h-8 rounded-xl bg-white border border-slate-100 flex items-center justify-center">
                        <Users size={16} />
                      </div>
                      <span className="text-[10px] font-bold uppercase tracking-widest italic text-sky-500">24 compañeros activos</span>
                   </div>
                </div>

                <div className="p-4 bg-white/50 border-2 border-white border-dashed rounded-2xl flex items-start gap-3">
                   <Info size={16} className="text-sky-400 shrink-0" />
                   <p className="text-[10px] font-bold text-slate-400 uppercase tracking-tight italic leading-relaxed">
                     Tu profesor ahora puede ver tus minutos de actividad para los retos escolares semanales. ¡Sigue así!
                   </p>
                </div>
             </div>
          </div>

          <button 
            onClick={handleLeave}
            className="w-full py-5 bg-white border-2 border-rose-100 text-rose-500 rounded-[2rem] font-black uppercase italic tracking-tighter hover:bg-rose-50 active:scale-95 transition-all shadow-sm"
          >
            Salir de la clase
          </button>
        </motion.div>
      )}

      <AnimatePresence>
        {showSuccess && (
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="fixed bottom-28 inset-x-6 z-50 pointer-events-none"
          >
            <div className="bg-emerald-500 text-white rounded-3xl p-5 shadow-2xl shadow-emerald-200 flex items-center gap-4">
              <div className="bg-white/20 p-2 rounded-xl">
                <Star size={24} className="fill-white" />
              </div>
              <div className="flex flex-col">
                <span className="text-[10px] font-black uppercase tracking-widest opacity-80 leading-none mb-1 text-emerald-100">¡Bienvenido!</span>
                <span className="text-sm font-black uppercase italic tracking-tighter leading-none">
                  Te has unido a la clase con éxito
                </span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const BenefitCard = ({ icon, title, desc }: any) => (
  <div className="bg-white p-4 rounded-2xl flex items-center gap-4 shadow-sm">
    <div className="p-3 bg-slate-50 rounded-xl">
      {icon}
    </div>
    <div>
      <h4 className="text-[10px] font-black text-slate-800 uppercase italic tracking-tight">{title}</h4>
      <p className="text-[9px] font-bold text-slate-400 uppercase tracking-tight">{desc}</p>
    </div>
    <div className="ml-auto">
      <ArrowRight size={14} className="text-slate-300" />
    </div>
  </div>
);

export default SchoolConnection;
