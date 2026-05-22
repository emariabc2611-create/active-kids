import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronRight, Sword, Shield, Map as MapIcon, Trophy } from 'lucide-react';

const Narrative: React.FC = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState(0);

  const steps = [
    {
      title: "¡Bienvenido, Recluta!",
      text: "El mundo ha sido invadido por criaturas invisibles que solo se revelan ante los niños más activos.",
      icon: <Sword size={64} className="text-white" />,
      bg: "bg-sky-600"
    },
    {
      title: "Tu Misión",
      text: "Debes salir a moverte. Cada paso que des, cada minuto que juegues, te acerca a estas criaturas.",
      icon: <MapIcon size={64} className="text-white" />,
      bg: "bg-emerald-600"
    },
    {
      title: "Gana Puntos",
      text: "Convertirás tus kilómetros en puntos. ¡Sube de nivel y desbloquea equipo nuevo!",
      icon: <Shield size={64} className="text-white" />,
      bg: "bg-orange-600"
    },
    {
      title: "Sube en el Ranking",
      text: "Compite con tus amigos, tu clase e incluso otros colegios por ser el mejor cazador.",
      icon: <Trophy size={64} className="text-white" />,
      bg: "bg-indigo-600"
    }
  ];

  const next = () => {
    if (step < steps.length - 1) {
      setStep(step + 1);
    } else {
      navigate('/dashboard');
    }
  };

  return (
    <div className={`h-screen w-screen flex flex-col items-center justify-center p-8 transition-colors duration-500 ${steps[step].bg}`}>
      <AnimatePresence mode="wait">
        <motion.div
          key={step}
          initial={{ opacity: 0, scale: 0.8, rotate: -10 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          exit={{ opacity: 0, scale: 1.2, rotate: 10 }}
          className="flex flex-col items-center text-center text-white"
        >
          <div className="mb-12 p-8 bg-white/20 rounded-[4rem] backdrop-blur-sm border-4 border-white/30 shadow-2xl">
            {steps[step].icon}
          </div>

          <h1 className="text-4xl font-black mb-6 uppercase tracking-tight leading-none drop-shadow-lg">
            {steps[step].title}
          </h1>

          <p className="text-xl font-bold opacity-90 leading-relaxed mb-16 max-w-sm">
            {steps[step].text}
          </p>
        </motion.div>
      </AnimatePresence>

      <button
        onClick={next}
        className="fixed bottom-12 px-12 py-5 bg-white text-dark rounded-[2rem] font-black text-xl shadow-2xl flex items-center gap-3 active:scale-95 transition-transform"
        style={{ color: steps[step].bg.replace('bg-', '').replace('-600', '') === 'sky' ? '#0284c7' : '#1e293b' }}
      >
        {step === steps.length - 1 ? '¡VAMOS!' : 'SIGUIENTE'} <ChevronRight />
      </button>

      {/* Progress Pills */}
      <div className="fixed bottom-40 flex gap-2">
        {steps.map((_, i) => (
          <div 
            key={i} 
            className={`h-2 rounded-full transition-all duration-300 ${i === step ? 'w-8 bg-white' : 'w-2 bg-white/30'}`} 
          />
        ))}
      </div>
    </div>
  );
};

export default Narrative;
