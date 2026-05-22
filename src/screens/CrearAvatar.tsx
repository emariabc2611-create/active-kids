import React, { useState, Suspense, useRef, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppContext } from '../contexts/AppContext';
import { motion, AnimatePresence } from 'motion/react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Float, ContactShadows, PerspectiveCamera, Stars } from '@react-three/drei';
import { 
  Check, 
  ChevronRight, 
  User, 
  Palette as Hair, 
  Eye, 
  Shirt, 
  Briefcase as Accessory, 
  Palette,
  Wind,
  Shield,
  Zap,
  Sword,
  Sparkles,
  Crown,
  Ghost,
  Backpack,
  RotateCcw,
  Star as LucideStar,
  Trophy,
  Footprints
} from 'lucide-react';
import * as THREE from 'three';

import { Character3D } from '../components/character/Character3D';

const CrearAvatar: React.FC = () => {
  const { user, setUser } = useAppContext();
  const navigate = useNavigate();
  const [tab, setTab] = useState<'hair' | 'eyes' | 'skin' | 'clothing' | 'accessory'>('hair');
  const [showAnimation, setShowAnimation] = useState(false);

  const [avatar, setAvatar] = useState({
    name: user?.name || '',
    hairStyle: 'corto',
    hairColor: '#3B2F2F',
    eyeStyle: 'felices',
    skinTone: '#FCD34D',
    clothingStyle: 'explorador',
    accessory: 'none'
  });

  const hairStyles = [
    { id: 'corto', label: 'Corto' },
    { id: 'largo', label: 'Largo' },
    { id: 'pinchos', label: 'Pinchos' },
    { id: 'coleta', label: 'Coleta' },
    { id: 'afro', label: 'Afro' },
    { id: 'rapado', label: 'Rapado' }
  ];

  const hairColors = [
    { value: '#111111', label: 'Negro' },
    { value: '#3b2f2f', label: 'Marrón' },
    { value: '#fde047', label: 'Rubio' },
    { value: '#ef4444', label: 'Rojo' },
    { value: '#3b82f6', label: 'Azul' },
    { value: '#22c55e', label: 'Verde' },
    { value: '#ec4899', label: 'Rosa' }
  ];

  const eyeStyles = [
    { id: 'grandes', label: 'Grandes' },
    { id: 'pequeños', label: 'Pequeños' },
    { id: 'felices', label: 'Felices' },
    { id: 'dormidos', label: 'Dormidos' },
    { id: 'sorprendidos', label: 'Wooo!' }
  ];

  const skinTones = [
    { value: '#ffe4e6', label: 'Claro' },
    { value: '#fcd34d', label: 'Medio' },
    { value: '#d97706', label: 'Bronce' },
    { value: '#78350f', label: 'Oscuro' },
    { value: '#451a03', label: 'Ébano' }
  ];

  const clothingStyles = [
    { id: 'aventurero', label: 'Aventurero', icon: <Wind size={20} /> },
    { id: 'ninja', label: 'Ninja', icon: <Zap size={20} /> },
    { id: 'explorador', label: 'Explorador', icon: <Target size={20} /> },
    { id: 'deportista', label: 'Deportista', icon: <Footprints size={20} /> },
    { id: 'mago', label: 'Mago', icon: <Sparkles size={20} /> },
    { id: 'guerrero', label: 'Guerrero', icon: <Sword size={20} /> }
  ];

  const accessories = [
    { id: 'none', label: 'Ninguno', icon: <RotateCcw size={20} />, value: 'none' },
    { id: 'gorra', label: 'Gorra', icon: <User size={20} />, value: 'gorra' },
    { id: 'mochila', label: 'Mochila', icon: <Backpack size={20} />, value: 'mochila' },
    { id: 'gafas', label: 'Gafas', icon: <Eye size={20} />, value: 'gafas' },
    { id: 'corona', label: 'Corona', icon: <Crown size={20} />, value: 'corona' },
    { id: 'espada', label: 'Espada', icon: <Sword size={20} />, value: 'espada' },
    { id: 'capa', label: 'Capa', icon: <Ghost size={20} />, value: 'capa' }
  ];

  const handleFinish = () => {
    setShowAnimation(true);
    setTimeout(() => {
      if (user) {
        setUser({ 
          ...user, 
          avatar: avatar,
          avatarConfig: avatar, 
          avatarName: avatar.name || 'Héroe'
        });
        navigate('/dashboard');
      }
    }, 2500);
  };

  return (
    <div className="h-screen bg-sky-400 flex flex-col items-center overflow-hidden font-sans relative">
      <AnimatePresence>
        {showAnimation && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 z-50 bg-sky-600 flex flex-col items-center justify-center text-white"
          >
            <motion.div
              animate={{ 
                scale: [1, 2, 1],
                rotate: [0, 360, 720]
              }}
              transition={{ duration: 2 }}
              className="mb-8"
            >
              <Sparkles size={120} className="text-yellow-400 fill-current" />
            </motion.div>
            <motion.h2 
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="text-5xl font-black italic uppercase text-center px-6 drop-shadow-2xl"
            >
              ¡TU AVENTURA<br /><span className="text-yellow-300">COMIENZA YA!</span>
            </motion.h2>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Viewport 3D */}
      <div className="w-full h-[45vh] relative lg:h-[55vh]">
        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-sky-400 via-sky-400/50 to-transparent pointer-events-none z-10" />
        
        <Canvas shadows>
          <PerspectiveCamera makeDefault position={[0, 1.4, 3.5]} fov={40} />
          <ambientLight intensity={0.8} />
          <Stars radius={100} depth={50} count={2000} factor={4} saturation={0} fade speed={1} />
          <spotLight position={[5, 10, 5]} angle={0.25} penumbra={1} intensity={2} castShadow />
          
          <Suspense fallback={null}>
            <Character3D config={avatar} />
            <ContactShadows position={[0, -0.9, 0]} opacity={0.4} scale={10} blur={2} far={1} />
          </Suspense>
          
          <OrbitControls 
            enablePan={false} 
            enableZoom={false} 
            minPolarAngle={Math.PI / 4} 
            maxPolarAngle={Math.PI / 1.8} 
            autoRotate={showAnimation}
            autoRotateSpeed={20}
          />
        </Canvas>

        {/* Tabs Selection */}
        <div className="absolute top-6 inset-x-0 flex flex-col items-center z-20 px-4">
          <div className="bg-white/30 backdrop-blur-xl border-4 border-white/40 p-1.5 rounded-[2.5rem] flex gap-1 overflow-x-auto max-w-full no-scrollbar shadow-xl">
            {[
              { id: 'hair', icon: <Hair size={18} />, label: 'Pelo' },
              { id: 'eyes', icon: <Eye size={18} />, label: 'Ojos' },
              { id: 'skin', icon: <Palette size={18} />, label: 'Piel' },
              { id: 'clothing', icon: <Shirt size={18} />, label: 'Ropa' },
              { id: 'accessory', icon: <Accessory size={18} />, label: 'Extras' }
            ].map(t => (
              <button
                key={t.id}
                onClick={() => setTab(t.id as any)}
                className={`flex items-center gap-2 px-5 py-3 rounded-3xl text-[10px] font-black uppercase tracking-widest transition-all whitespace-nowrap ${
                  tab === t.id ? 'bg-sky-600 text-white shadow-lg scale-105' : 'text-sky-900 hover:text-white hover:bg-white/10'
                }`}
              >
                {t.icon}
                <span className="hidden sm:inline">{t.label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Control Panel */}
      <motion.div 
        initial={{ y: 300 }}
        animate={{ y: 0 }}
        className="flex-1 w-full bg-white rounded-t-[4rem] px-6 pt-10 pb-6 shadow-[0_-20px_50px_rgba(2,132,199,0.2)] z-30 flex flex-col border-t-8 border-sky-100"
      >
        <div className="max-w-md mx-auto w-full flex-1 flex flex-col">
          <div className="mb-6 relative">
            <input 
              type="text" 
              value={avatar.name}
              onChange={(e) => setAvatar({...avatar, name: e.target.value})}
              className="w-full bg-sky-50 border-4 border-sky-100 focus:border-yellow-400 p-5 rounded-[2.5rem] font-black text-2xl text-sky-800 outline-none transition-all placeholder:text-sky-200 text-center uppercase italic tracking-tighter"
              placeholder="¿TU NOMBRE DE HÉROE?"
              maxLength={12}
            />
            {avatar.name && (
              <div className="absolute -right-2 -top-2 bg-yellow-400 p-2 rounded-xl shadow-lg rotate-12 animate-bounce border-2 border-white">
                <Check className="text-sky-900" size={20} />
              </div>
            )}
          </div>

          <div className="flex-1 overflow-y-auto no-scrollbar pb-32">
            <AnimatePresence mode="wait">
              {tab === 'hair' && (
                <motion.div 
                  key="hair"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="space-y-6"
                >
                  <div className="grid grid-cols-3 gap-3">
                    {hairStyles.map(s => (
                      <button
                        key={s.id}
                        onClick={() => setAvatar({...avatar, hairStyle: s.id})}
                        className={`p-4 h-24 rounded-3xl flex flex-col items-center justify-center gap-2 transition-all border-4 ${
                          avatar.hairStyle === s.id ? 'bg-sky-600 border-sky-200 text-white shadow-xl scale-105' : 'bg-sky-50 border-transparent text-sky-400'
                        }`}
                      >
                        <span className="text-[10px] font-black uppercase tracking-tighter">{s.label}</span>
                      </button>
                    ))}
                  </div>
                  <div className="flex justify-between items-center bg-sky-50 p-5 rounded-[2.5rem] border-2 border-sky-100">
                    {hairColors.map(c => (
                      <button
                        key={c.value}
                        onClick={() => setAvatar({...avatar, hairColor: c.value})}
                        className={`w-10 h-10 rounded-full border-4 transition-all hover:scale-110 ${
                          avatar.hairColor === c.value ? 'border-sky-400 scale-125 shadow-lg z-10' : 'border-white'
                        }`}
                        style={{ backgroundColor: c.value }}
                      />
                    ))}
                  </div>
                </motion.div>
              )}

              {tab === 'eyes' && (
                <motion.div 
                  key="eyes"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="grid grid-cols-2 gap-3"
                >
                  {eyeStyles.map(e => (
                    <button
                      key={e.id}
                      onClick={() => setAvatar({...avatar, eyeStyle: e.id})}
                      className={`p-6 h-20 rounded-[2.5rem] flex flex-col items-center justify-center gap-3 transition-all border-4 ${
                        avatar.eyeStyle === e.id ? 'bg-sky-600 border-sky-200 text-white shadow-xl scale-105' : 'bg-sky-50 border-transparent text-sky-400'
                      }`}
                    >
                      <span className="text-xs font-black uppercase italic tracking-widest">{e.label}</span>
                    </button>
                  ))}
                </motion.div>
              )}

              {tab === 'skin' && (
                <motion.div 
                   key="skin"
                   initial={{ opacity: 0, y: 10 }}
                   animate={{ opacity: 1, y: 0 }}
                   exit={{ opacity: 0, y: -10 }}
                   className="grid grid-cols-5 gap-3"
                >
                  {skinTones.map(s => (
                    <button
                      key={s.value}
                      onClick={() => setAvatar({...avatar, skinTone: s.value})}
                      className={`aspect-square rounded-3xl border-4 transition-all ${
                        avatar.skinTone === s.value ? 'border-sky-500 scale-110 shadow-xl z-10' : 'border-sky-50'
                      }`}
                      style={{ backgroundColor: s.value }}
                    />
                  ))}
                </motion.div>
              )}

              {tab === 'clothing' && (
                 <motion.div 
                   key="clothing"
                   initial={{ opacity: 0, y: 10 }}
                   animate={{ opacity: 1, y: 0 }}
                   exit={{ opacity: 0, y: -10 }}
                   className="grid grid-cols-2 gap-3"
                 >
                   {clothingStyles.map(c => (
                     <button
                       key={c.id}
                       onClick={() => setAvatar({...avatar, clothingStyle: c.id})}
                       className={`p-6 h-28 rounded-[2.5rem] flex flex-col items-center justify-center gap-3 transition-all border-4 ${
                         avatar.clothingStyle === c.id ? 'bg-sky-600 border-sky-200 text-white shadow-xl scale-105' : 'bg-sky-50 border-transparent text-sky-400'
                       }`}
                     >
                       <div className={`${avatar.clothingStyle === c.id ? 'text-yellow-300' : 'text-sky-300'}`}>{c.icon}</div>
                       <span className="text-[10px] font-black uppercase tracking-widest leading-none">{c.label}</span>
                     </button>
                   ))}
                 </motion.div>
              )}

              {tab === 'accessory' && (
                 <motion.div 
                   key="accessory"
                   initial={{ opacity: 0, y: 10 }}
                   animate={{ opacity: 1, y: 0 }}
                   exit={{ opacity: 0, y: -10 }}
                   className="grid grid-cols-2 gap-3"
                 >
                   {accessories.map(acc => (
                     <button
                       key={acc.id}
                       onClick={() => setAvatar({...avatar, accessory: acc.value})}
                       className={`p-6 h-28 rounded-[2.5rem] flex flex-col items-center justify-center gap-3 transition-all border-4 ${
                         avatar.accessory === acc.value ? 'bg-yellow-400 border-yellow-200 text-sky-900 shadow-xl scale-105' : 'bg-sky-50 border-transparent text-sky-400'
                       }`}
                     >
                       <div className={`${avatar.accessory === acc.value ? 'text-sky-900' : 'text-sky-300'}`}>{acc.icon}</div>
                       <span className="text-[10px] font-black uppercase tracking-widest leading-none">{acc.label}</span>
                     </button>
                   ))}
                 </motion.div>
              )}
            </AnimatePresence>
          </div>

          <div className="absolute bottom-0 left-0 right-0 px-6 pb-8 pt-10 bg-gradient-to-t from-white via-white to-transparent">
            <button
              onClick={handleFinish}
              disabled={!avatar.name}
              className="w-full py-6 bg-yellow-400 text-sky-900 rounded-[2.5rem] font-black text-2xl shadow-[0_12px_0_rgba(202,138,4,1)] flex items-center justify-center gap-4 active:translate-y-2 active:shadow-none transition-all disabled:opacity-30 disabled:grayscale relative group"
            >
              <div className="absolute inset-x-0 top-0 h-1.5 bg-white/40 rounded-full mx-8 mt-1.5" />
              <Zap className="fill-current animate-pulse group-hover:scale-125 transition-transform" />
              ¡MI AVENTURA COMIENZA!
            </button>
          </div>
        </div>
      </motion.div>

      {/* Decorative Icons */}
      <div className="hidden lg:block absolute top-1/2 left-20 -translate-y-1/2 opacity-20 text-white">
        <LucideStar size={100} className="animate-spin-slow" />
      </div>
      <div className="hidden lg:block absolute top-1/2 right-20 -translate-y-1/2 opacity-20 text-white">
        <Trophy size={100} className="animate-bounce-slow" />
      </div>
    </div>
  );
};

const Target = ({ size, className }: any) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></svg>;

export default CrearAvatar;


