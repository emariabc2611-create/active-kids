import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShieldCheck, Info, X, MapPin, Eye, Lock } from 'lucide-react';

export const ParentalSafetySection: React.FC = () => {
  const [showModal, setShowModal] = useState(false);

  return (
    <>
      <div className="bg-sky-50 border-2 border-sky-100 rounded-3xl p-5 mb-6 relative overflow-hidden group">
        <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
          <ShieldCheck size={64} className="text-sky-600" />
        </div>
        
        <div className="flex items-start gap-4">
          <div className="bg-white p-2 rounded-2xl shadow-sm">
            <ShieldCheck className="text-sky-600" size={24} />
          </div>
          <div className="flex-1">
            <h4 className="text-lg font-black text-sky-900 uppercase leading-none mb-1">Con Control Parental</h4>
            <p className="text-xs font-medium text-sky-700/70 leading-relaxed max-w-[200px]">
              La ubicación y los desplazamientos están protegidos y supervisados.
            </p>
          </div>
        </div>
        
        <button 
          onClick={() => setShowModal(true)}
          className="mt-4 flex items-center gap-2 text-[10px] font-black uppercase text-sky-600 hover:text-sky-800 transition-colors bg-white/50 px-3 py-1.5 rounded-full"
        >
          <Info size={12} />
          Más información
        </button>
      </div>

      <AnimatePresence>
        {showModal && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowModal(false)}
              className="absolute inset-0 bg-sky-900/60 backdrop-blur-sm"
            />
            
            <motion.div 
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="relative bg-white w-full max-w-sm rounded-[3rem] p-8 shadow-2xl border-4 border-sky-100"
            >
              <button 
                onClick={() => setShowModal(false)}
                className="absolute top-6 right-6 p-2 bg-sky-50 text-sky-600 rounded-2xl hover:bg-sky-100 transition-colors"
              >
                <X size={20} />
              </button>

              <div className="flex flex-col items-center text-center">
                <div className="bg-yellow-100 p-4 rounded-3xl mb-6">
                  <ShieldCheck className="text-yellow-600" size={48} />
                </div>
                
                <h3 className="text-2xl font-black text-sky-900 uppercase italic tracking-tighter mb-4">
                  TU SEGURIDAD ES <br /><span className="text-yellow-500">NUESTRA PRIORIDAD</span>
                </h3>
                
                <div className="space-y-4 text-sm font-medium text-sky-800/80 leading-relaxed mb-8">
                  <div className="flex items-center gap-3 bg-sky-50 p-4 rounded-2xl">
                    <MapPin className="text-sky-500 shrink-0" size={20} />
                    <p className="text-left">Usamos la ubicación solo para objetivos educativos y de salud.</p>
                  </div>
                  <div className="flex items-center gap-3 bg-sky-50 p-4 rounded-2xl">
                    <Eye className="text-sky-500 shrink-0" size={20} />
                    <p className="text-left">Siempre bajo la supervisión y consentimiento de tus padres.</p>
                  </div>
                  <div className="flex items-center gap-3 bg-sky-50 p-4 rounded-2xl">
                    <Lock className="text-sky-500 shrink-0" size={20} />
                    <p className="text-left">Tus datos están encriptados y nunca se comparten con terceros.</p>
                  </div>
                </div>

                <button 
                  onClick={() => setShowModal(false)}
                  className="w-full py-4 bg-sky-600 text-white rounded-2xl font-black uppercase text-sm shadow-lg hover:bg-sky-700 transition-all active:scale-95"
                >
                  ¡Entendido!
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};
