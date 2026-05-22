import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppContext } from '../contexts/AppContext';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ChevronLeft, 
  Smartphone, 
  Watch, 
  Activity, 
  Heart, 
  Cloud, 
  Plus, 
  Unlink, 
  CheckCircle2, 
  AlertCircle,
  Zap
} from 'lucide-react';
import { Device } from '../types';

const Devices: React.FC = () => {
  const { user, linkDevice, unlinkDevice } = useAppContext();
  const navigate = useNavigate();
  const [connectingId, setConnectingId] = useState<string | null>(null);
  const [showSuccess, setShowSuccess] = useState<string | null>(null);

  const linkedDevices = user?.linkedDevices || [];

  const availableDevices: Device[] = [
    { id: 'mobile', name: 'Teléfono Móvil', type: 'phone', connected: false },
    { id: 'smartwatch', name: 'Apple Watch', type: 'watch', connected: false },
    { id: 'band', name: 'Pulsera de Actividad', type: 'band', connected: false },
    { id: 'google_fit', name: 'Google Fit', type: 'service', connected: false },
    { id: 'apple_health', name: 'Apple Health', type: 'service', connected: false },
  ];

  const handleLink = (device: Device) => {
    setConnectingId(device.id);
    
    // Simulate connection process
    setTimeout(() => {
      linkDevice(device);
      setConnectingId(null);
      setShowSuccess(device.name);
      
      setTimeout(() => setShowSuccess(null), 3000);
    }, 1500);
  };

  const isConnected = (id: string) => linkedDevices.some(d => d.id === id);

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
          <h1 className="text-3xl font-black text-slate-800 tracking-tighter uppercase italic">VINCULAR DISPOSITIVOS</h1>
        </div>
      </div>

      <div className="bg-gradient-to-br from-white to-sky-50 rounded-[2.5rem] p-6 mb-8 border-2 border-white shadow-sm relative overflow-hidden">
        <div className="absolute top-0 right-0 p-4 opacity-5">
           <Zap size={100} />
        </div>
        <div className="relative z-10">
          <p className="text-xs font-bold text-slate-500 leading-relaxed uppercase tracking-tight italic">
            Conecta tus dispositivos favoritos para registrar automáticamente tus pasos, kilómetros recorridos, energía quemada y minutos de juego activo. ¡Cuanto más te muevas, más rápido evolucionará tu mascota!
          </p>
        </div>
      </div>

      <div className="space-y-4">
        {availableDevices.map((device) => {
          const connected = isConnected(device.id);
          const connecting = connectingId === device.id;
          
          return (
            <div 
              key={device.id}
              className={`bg-white rounded-[2rem] p-5 shadow-sm border-2 transition-all ${connected ? 'border-sky-200 bg-sky-50/30' : 'border-transparent'}`}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className={`p-4 rounded-2xl ${connected ? 'bg-sky-500 text-white shadow-lg shadow-sky-100' : 'bg-slate-100 text-slate-400'}`}>
                    <DeviceIcon type={device.id} />
                  </div>
                  <div>
                    <h3 className="text-sm font-black text-slate-800 uppercase italic tracking-tight">{device.name}</h3>
                    <div className="flex items-center gap-1.5 mt-1">
                      <div className={`w-2 h-2 rounded-full ${connected ? 'bg-emerald-500' : 'bg-slate-300'}`} />
                      <span className={`text-[10px] font-bold uppercase tracking-widest ${connected ? 'text-emerald-600' : 'text-slate-400'}`}>
                        {connected ? 'Conectado' : 'No conectado'}
                      </span>
                    </div>
                  </div>
                </div>

                {connected ? (
                  <button 
                    onClick={() => unlinkDevice(device.id)}
                    className="p-3 bg-rose-50 text-rose-500 rounded-xl hover:bg-rose-100 transition-colors"
                    title="Desvincular"
                  >
                    <Unlink size={20} />
                  </button>
                ) : (
                  <button 
                    onClick={() => handleLink(device)}
                    disabled={connecting}
                    className={`flex items-center gap-2 px-6 py-3 rounded-2xl font-black uppercase italic text-xs tracking-tighter transition-all ${connecting ? 'bg-slate-100 text-slate-400 cursor-wait' : 'bg-sky-600 text-white shadow-lg shadow-sky-200 active:scale-95'}`}
                  >
                    {connecting ? (
                      <>
                        <div className="w-4 h-4 border-2 border-slate-400 border-t-transparent rounded-full animate-spin" />
                        Vinculando...
                      </>
                    ) : (
                      <>
                        <Plus size={16} />
                        Vincular
                      </>
                    )}
                  </button>
                )}
              </div>
              
              {connected && (
                <div className="mt-4 pt-4 border-t border-sky-100 flex justify-between items-center text-[9px] font-bold uppercase tracking-widest text-sky-400">
                  <span>Última Sincronización: Hoy, hace 5 min</span>
                  <div className="flex items-center gap-1">
                     <CheckCircle2 size={10} />
                     Sincronizado
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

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
                <CheckCircle2 size={24} />
              </div>
              <div className="flex flex-col">
                <span className="text-[10px] font-black uppercase tracking-widest opacity-80 leading-none mb-1 text-emerald-100">¡Éxito!</span>
                <span className="text-sm font-black uppercase italic tracking-tighter leading-none">
                  {showSuccess} vinculado correctamente
                </span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const DeviceIcon = ({ type }: { type: string }) => {
  switch (type) {
    case 'mobile': return <Smartphone size={24} />;
    case 'smartwatch': return <Watch size={24} />;
    case 'band': return <Activity size={24} />;
    case 'google_fit': return <Heart size={24} />;
    case 'apple_health': return <Cloud size={24} />;
    default: return <Smartphone size={24} />;
  }
};

export default Devices;
