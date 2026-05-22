import React, { useState, useEffect, useCallback, useRef } from 'react';
import { APIProvider, Map, AdvancedMarker, Pin, MapMouseEvent } from '@vis.gl/react-google-maps';
import { motion, AnimatePresence } from 'motion/react';
import { useAppContext } from '../contexts/AppContext';
import { CREATURES } from '../constants';
import { Creature } from '../types';
import { Sword, MapPin, Navigation, Info, Check, X, Zap, Target, Sparkles } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Tracker } from '../components/activity/Tracker';

const API_KEY = process.env.GOOGLE_MAPS_PLATFORM_KEY || '';

const Capture: React.FC = () => {
  const { captureCreature, addActivity, activeSession } = useAppContext();
  const navigate = useNavigate();
  const [userPos, setUserPos] = useState({ lat: 37.1773, lng: -3.5986 }); // Granada default
  const [nearbyCreatures, setNearbyCreatures] = useState<Creature[]>([]);
  const [selectedCreature, setSelectedCreature] = useState<Creature | null>(null);
  const [capturing, setCapturing] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const lastSpawnPos = useRef<{lat: number, lng: number} | null>(null);

  const spawnCreatures = (center: {lat: number, lng: number}, isInitial = false) => {
    const newCreatures: Creature[] = [];
    
    // PROGRESSIVE SPAWNING CONFIG
    // Rings define distance from user (approx in lat/lng degrees)
    // 0.001 is approx 110 meters
    const pools = [
      // Ring 1: Very Near (Now 100m - 400m) - Fewer at start
      { 
        count: isInitial ? 2 : 1, 
        minRadius: 0.001, 
        maxRadius: 0.004, 
        rarities: ['common'] 
      },
      // Ring 2: Medium (400m - 1km)
      { 
        count: isInitial ? 2 : 2, 
        minRadius: 0.004, 
        maxRadius: 0.010, 
        rarities: ['common', 'uncommon'] 
      },
      // Ring 3: Far (1km - 3km)
      { 
        count: 1, 
        minRadius: 0.010, 
        maxRadius: 0.025, 
        rarities: ['rare', 'epic'] 
      },
      // Ring 4: Exploration (3km - 6km) - Rare rewards for distance
      { 
        count: 1, 
        minRadius: 0.030, 
        maxRadius: 0.060, 
        rarities: ['legendary'] 
      }
    ];

    pools.forEach(pool => {
      const validBases = CREATURES.filter(c => pool.rarities.includes(c.rarity));
      if (validBases.length === 0) return;

      // Shuffle validBases to ensure variety in this pool
      const shuffled = [...validBases].sort(() => Math.random() - 0.5);

      for (let i = 0; i < pool.count; i++) {
        const angle = Math.random() * Math.PI * 2;
        // Ensure distance is between min and max radius to prevent overlapping with user
        const dist = pool.minRadius + (Math.random() * (pool.maxRadius - pool.minRadius));
        
        // Pick from shuffled list, cycling if count > validBases.length
        const creatureBase = shuffled[i % shuffled.length];
        
        newCreatures.push({
          ...creatureBase,
          id: `${creatureBase.id}-${Date.now()}-${Math.random()}`,
          position: {
            lat: center.lat + Math.cos(angle) * dist,
            lng: center.lng + Math.sin(angle) * dist,
          }
        });
      }
    });

    setNearbyCreatures(prev => {
      // Limit total active creatures to keep map clean and performance high
      // Also filters out very high distances if list gets too long
      const combined = [...prev, ...newCreatures];
      return combined.slice(-20); 
    });
    
    lastSpawnPos.current = center;
  };

  // Sync with active session position and trigger dynamic spawns
  useEffect(() => {
    if (activeSession.lastPos) {
      setUserPos(activeSession.lastPos);
      
      // If we moved significantly (e.g. 300m) from last spawn, spawn more!
      if (lastSpawnPos.current) {
        const d = Math.sqrt(
          Math.pow(activeSession.lastPos.lat - lastSpawnPos.current.lat, 2) + 
          Math.pow(activeSession.lastPos.lng - lastSpawnPos.current.lng, 2)
        );
        if (d > 0.003) { // approx 330m move required for new spawns
          spawnCreatures(activeSession.lastPos);
        }
      }
    }
  }, [activeSession.lastPos]);

  // Initial spawn
  useEffect(() => {
    const handleInitialSpawn = (pos: {lat: number, lng: number}) => {
      setUserPos(pos);
      spawnCreatures(pos, true);
    };

    if (activeSession.lastPos) {
      handleInitialSpawn(activeSession.lastPos);
    } else {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          handleInitialSpawn({
            lat: position.coords.latitude,
            lng: position.coords.longitude,
          });
        },
        (error) => {
          console.log("Error inicial", error);
          handleInitialSpawn(userPos);
        }
      );
    }
  }, []);

  const handleCapture = () => {
    if (selectedCreature) {
      setCapturing(true);
      setTimeout(() => {
        captureCreature(selectedCreature.id);
        addActivity(0.2, 5); // Winning a battle adds some activity bonus
        setCapturing(false);
        setShowSuccess(true);
        setNearbyCreatures(prev => prev.filter(c => c.id !== selectedCreature.id));
      }, 2000);
    }
  };

  if (!API_KEY) {
    return (
      <div className="flex flex-col items-center justify-center h-full p-8 text-center bg-sky-50">
         <MapPin size={64} className="text-sky-300 mb-4" />
         <h2 className="text-2xl font-black text-sky-600 mb-2 uppercase">Mapa en pausa</h2>
         <p className="text-sky-400 font-bold mb-8">Necesitas configurar tu GOOGLE_MAPS_PLATFORM_KEY en los secretos para ver el mapa real.</p>
         <button 
          onClick={() => navigate('/dashboard')}
          className="bg-sky-600 text-white px-8 py-3 rounded-2xl font-black uppercase shadow-lg"
         >
           VOLVER AL INICIO
         </button>
      </div>
    );
  }

  return (
    <div className="relative h-full w-full bg-slate-900 border-x-4 border-slate-900">
      <APIProvider apiKey={API_KEY} version="weekly">
        <Map
          center={userPos}
          zoom={15}
          mapId="e860953a842f1b40"
          disableDefaultUI
          onClick={() => setSelectedCreature(null)}
          internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
          className="w-full h-full"
        >
          {/* User Marker */}
          <AdvancedMarker position={userPos}>
            <div className="relative flex items-center justify-center">
              <motion.div 
                animate={{ scale: [1, 1.5, 1], opacity: [0.5, 0, 0.5] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="absolute w-12 h-12 bg-sky-400 rounded-full"
              />
              <div className="relative w-4 h-4 bg-white border-2 border-sky-600 rounded-full shadow-lg" />
            </div>
          </AdvancedMarker>

          {/* Creature Markers */}
          {nearbyCreatures.map(creature => (
            <AdvancedMarker 
              key={creature.id} 
              position={creature.position!}
              onClick={(e) => {
                // @ts-ignore
                if (e.domEvent) e.domEvent.stopPropagation();
                setSelectedCreature(creature);
              }}
            >
              <div className="relative cursor-pointer group">
                <motion.div 
                  animate={{ y: [0, -5, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                  className="bg-white p-1 rounded-full border-2 border-orange-500 shadow-xl overflow-hidden w-12 h-12"
                >
                  <img src={creature.imageUrl} alt={creature.name} className="w-full h-full" />
                </motion.div>
                <div className="absolute top-0 right-0 -mr-1 -mt-1 w-4 h-4 bg-orange-500 rounded-full border border-white" />
              </div>
            </AdvancedMarker>
          ))}
        </Map>
      </APIProvider>

      {/* Overlay UI */}
      <div className="absolute top-6 left-6 right-6 flex justify-between items-start pointer-events-none">
        <div className="bg-slate-900/80 backdrop-blur-md px-4 py-3 rounded-3xl border border-white/20 text-white flex items-center gap-3 pointer-events-auto shadow-2xl">
          <div className="bg-sky-500/30 p-2 rounded-2xl">
            <Navigation className="text-sky-300" size={20} />
          </div>
          <div>
            <p className="text-[10px] font-black uppercase text-sky-400 opacity-60">Explorando</p>
            <p className="text-sm font-black truncate max-w-[150px]">PARQUE SUR</p>
          </div>
        </div>
        
        <button 
          onClick={() => navigate('/dashboard')}
          className="bg-white/10 backdrop-blur-md p-4 rounded-full border border-white/20 text-white pointer-events-auto hover:bg-white/20 active:scale-95 transition-all shadow-2xl"
        >
          <X size={24} />
        </button>
      </div>

      {/* Capture Dialog */}
      <AnimatePresence>
        {selectedCreature && !showSuccess && (
          <motion.div
            initial={{ y: 300 }}
            animate={{ y: 0 }}
            exit={{ y: 300 }}
            className="absolute bottom-20 left-6 right-6 bg-white rounded-[3rem] p-6 shadow-[0_20px_50px_rgba(0,0,0,0.5)] border-4 border-orange-100 flex flex-col items-center text-center z-[100]"
          >
            <div className="w-24 h-24 bg-orange-50 rounded-full p-2 mb-4 border-2 border-orange-100 shadow-inner">
               <img src={selectedCreature.imageUrl} alt={selectedCreature.name} className="w-full h-full animate-bounce-slow" />
            </div>
            
            <span className="bg-orange-100 text-orange-600 text-xs font-black px-3 py-1 rounded-full uppercase italic mb-2 tracking-wider">
               {selectedCreature.rarity}
            </span>
            
            <h3 className="text-3xl font-black text-slate-800 uppercase tracking-tighter mb-1">
              {selectedCreature.name}
            </h3>
            <p className="text-slate-400 font-bold text-sm mb-6 uppercase flex items-center justify-center gap-2 italic">
               <Zap size={14} /> Puntos de Poder: {selectedCreature.points}
            </p>

            <div className="flex gap-3 w-full">
               <button 
                onClick={() => setSelectedCreature(null)}
                className="flex-1 py-4 bg-slate-100 text-slate-600 rounded-2xl font-black text-lg shadow-inner active:scale-95 transition-transform"
               >
                 HUIDA
               </button>
               <button 
                onClick={handleCapture}
                disabled={capturing}
                className="flex-[2] py-4 bg-orange-500 text-white rounded-2xl font-black text-lg shadow-lg flex items-center justify-center gap-2 active:scale-95 transition-all overflow-hidden relative"
               >
                 {capturing ? (
                   <motion.div 
                    animate={{ rotate: 360 }} 
                    transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                   >
                     <Zap size={24} />
                   </motion.div>
                 ) : (
                   <>
                    <Sword size={24} /> CAZAR
                   </>
                 )}
               </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Success Animation */}
      <AnimatePresence>
        {showSuccess && (
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-sky-600/95 backdrop-blur-xl z-[200] flex flex-col items-center justify-center p-8 text-white text-center"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: [0, 1.2, 1] }}
              transition={{ duration: 0.5 }}
              className="bg-white p-8 rounded-full mb-8 shadow-[0_0_50px_rgba(255,255,255,0.4)]"
            >
              <Check size={80} className="text-sky-600" />
            </motion.div>
            
            <h2 className="text-5xl font-black mb-2 tracking-tighter italic">¡CAPTURADO!</h2>
            <p className="text-sky-200 font-bold mb-6 text-sm uppercase tracking-widest">Añadida a tu colección</p>
            <div className="space-y-1 mb-12">
              <p className="text-2xl font-bold opacity-80">Has Ganado {selectedCreature?.points} Puntos</p>
              {activeSession.isActive && (
                <motion.p 
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="text-yellow-300 font-black text-sm uppercase tracking-widest flex items-center justify-center gap-2"
                >
                  <Sparkles size={16} /> Bonus por Distancia: +{Math.round(Math.min(activeSession.distance, 1) * 100)}% XP
                </motion.p>
              )}
            </div>
            
            <button 
              onClick={() => {
                setShowSuccess(false);
                setSelectedCreature(null);
              }}
              className="px-12 py-4 bg-white text-sky-600 rounded-[2rem] font-black text-xl shadow-2xl active:scale-95 transition-all"
            >
              CONTINUAR
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Tutorial Hint */}
      {!activeSession.isActive && (
        <div className="absolute bottom-24 left-1/2 -translate-x-1/2 bg-slate-900/60 backdrop-blur-sm px-6 py-2 rounded-full border border-white/10 text-white/60 text-[10px] font-black uppercase tracking-widest whitespace-nowrap pointer-events-none">
           Pulsa sobre una criatura para cazar
        </div>
      )}

      {/* Real-time Tracking Panel */}
      <div className="absolute bottom-0 left-0 right-0 z-[110]">
        <Tracker />
      </div>
    </div>
  );
};

export default Capture;
