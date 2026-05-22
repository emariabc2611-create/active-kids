import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Play, Square, Footprints, Timer, Zap, MapPin } from 'lucide-react';
import { useAppContext } from '../../contexts/AppContext';

export const Tracker: React.FC = () => {
  const { activeSession, startSession, stopSession, updateSession } = useAppContext();
  const [elapsedTime, setElapsedTime] = useState(0);

  useEffect(() => {
    let watchId: number | null = null;

    // Start tracking immediately to show signal quality
    watchId = navigator.geolocation.watchPosition(
      (position) => {
        updateSession(
          position.coords.latitude, 
          position.coords.longitude, 
          position.coords.accuracy
        );
      },
      (error) => console.error('Error tracking location:', error),
      {
        enableHighAccuracy: true,
        maximumAge: 0,
        timeout: 10000
      }
    );

    return () => {
      if (watchId !== null) navigator.geolocation.clearWatch(watchId);
    };
  }, [updateSession]);

  useEffect(() => {
    if (activeSession.isActive) {
      const timerId = setInterval(() => {
        if (activeSession.startTime) {
          setElapsedTime(Math.floor((Date.now() - activeSession.startTime) / 1000));
        }
      }, 1000);

      return () => clearInterval(timerId);
    } else {
      setElapsedTime(0);
    }
  }, [activeSession.isActive, activeSession.startTime]);

  const formatTime = (seconds: number) => {
    const min = Math.floor(seconds / 60);
    const sec = seconds % 60;
    return `${min.toString().padStart(2, '0')}:${sec.toString().padStart(2, '0')}`;
  };

  const getSignalStatus = () => {
    const acc = activeSession.accuracy;
    if (acc === null) return { text: 'Buscando señal...', color: 'text-white/40' };
    if (acc <= 20) return { text: 'GPS preciso', color: 'text-emerald-400' };
    if (acc <= 50) return { text: 'GPS aceptable', color: 'text-yellow-400' };
    return { text: 'GPS débil', color: 'text-red-400' };
  };

  const signal = getSignalStatus();

  return (
    <div className="bg-slate-900/90 backdrop-blur-xl border-t-4 border-sky-500 p-6 shadow-[0_-10px_40px_rgba(0,0,0,0.4)]">
      <div className="max-w-md mx-auto">
        {/* Signal Status Bar */}
        <div className="flex items-center justify-between mb-4 px-2">
          <div className="flex items-center gap-2">
            <div className={`w-2 h-2 rounded-full animate-pulse ${signal.color.replace('text-', 'bg-')}`} />
            <span className={`text-[10px] font-black uppercase tracking-widest ${signal.color}`}>
              {signal.text}
            </span>
          </div>
          {activeSession.accuracy && (
            <span className="text-[10px] font-bold text-white/40 italic">
              ±{Math.round(activeSession.accuracy)}m
            </span>
          )}
        </div>

        {!activeSession.isActive ? (
          <button 
            onClick={startSession}
            className="w-full py-5 bg-sky-500 text-white rounded-[2rem] font-black text-xl shadow-[0_8px_0_rgba(2,132,199,1)] flex items-center justify-center gap-4 transition-all active:translate-y-1 active:shadow-none uppercase italic"
          >
            <Play fill="white" size={24} /> INICIAR ACTIVIDAD
          </button>
        ) : (
          <div className="space-y-6">
            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white/5 rounded-3xl p-4 border border-white/10">
                <div className="flex items-center gap-2 text-sky-400 mb-1">
                  <MapPin size={14} />
                  <span className="text-[10px] font-black uppercase tracking-widest">Distancia</span>
                </div>
                <p className="text-2xl font-black text-white italic">
                  {activeSession.distance.toFixed(2)} <span className="text-xs">KM</span>
                </p>
              </div>
              <div className="bg-white/5 rounded-3xl p-4 border border-white/10">
                <div className="flex items-center gap-2 text-yellow-400 mb-1">
                  <Timer size={14} />
                  <span className="text-[10px] font-black uppercase tracking-widest">Tiempo</span>
                </div>
                <p className="text-2xl font-black text-white italic">
                  {formatTime(elapsedTime)}
                </p>
              </div>
              <div className="bg-white/5 rounded-3xl p-4 border border-white/10">
                <div className="flex items-center gap-2 text-pink-400 mb-1">
                  <Footprints size={14} />
                  <span className="text-[10px] font-black uppercase tracking-widest">Pasos</span>
                </div>
                <p className="text-2xl font-black text-white italic">
                  {activeSession.steps.toLocaleString()}
                </p>
              </div>
              <div className="bg-white/5 rounded-3xl p-4 border border-white/10">
                <div className="flex items-center gap-2 text-emerald-400 mb-1">
                  <Zap size={14} />
                  <span className="text-[10px] font-black uppercase tracking-widest">Velocidad</span>
                </div>
                <p className="text-2xl font-black text-white italic">
                  {activeSession.speed.toFixed(1)} <span className="text-xs">KM/H</span>
                </p>
              </div>
            </div>

            <button 
              onClick={stopSession}
              className="w-full py-5 bg-red-500 text-white rounded-[2rem] font-black text-xl shadow-[0_8px_0_rgba(185,28,28,1)] flex items-center justify-center gap-4 transition-all active:translate-y-1 active:shadow-none uppercase italic"
            >
              <Square fill="white" size={20} /> DETENER ACTIVIDAD
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
