import React, { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useAppContext } from '../contexts/AppContext';
import { motion } from 'motion/react';
import { ChevronLeft, Mail, Lock, User, GraduationCap, School, Calendar } from 'lucide-react';
import { ParentalSafetySection } from '../components/ParentalSafetySection';

const Auth: React.FC = () => {
  const [searchParams] = useSearchParams();
  const mode = searchParams.get('mode') || 'login';
  const navigate = useNavigate();
  const { setUser } = useAppContext();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    age: '',
    grade: '',
    school: '',
    role: 'child' as const
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, this would involve Firebase Auth
    const newUser = {
      uid: Math.random().toString(36).substring(7),
      name: formData.name || 'Aventurero',
      email: formData.email,
      role: formData.role,
      age: parseInt(formData.age) || 10,
      grade: formData.grade,
      school: formData.school,
      level: 1,
      points: 0,
      totalKm: 0,
      totalMinutes: 0
    };
    setUser(newUser);
    navigate('/crear-avatar');
  };

  return (
    <div className="min-h-screen bg-sky-400 flex flex-col p-6 font-sans relative overflow-hidden">
      {/* Background Decoration */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-sky-300/30 rounded-full blur-3xl -mr-32 -mt-32" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-sky-500/30 rounded-full blur-3xl -ml-32 -mb-32" />

      <button onClick={() => navigate('/')} className="mb-8 text-white flex items-center gap-2 font-black text-sm uppercase tracking-widest drop-shadow-md z-10">
        <ChevronLeft size={24} /> VOLVER
      </button>

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-white rounded-[3rem] p-8 shadow-[0_20px_50px_rgba(0,0,0,0.1)] border-8 border-sky-600/10 z-10 relative"
      >
        <div className="flex justify-center mb-6">
           <div className="bg-sky-50 p-4 rounded-3xl shadow-inner border-2 border-sky-100">
              <GraduationCap size={40} className="text-sky-600" />
           </div>
        </div>

        <h2 className="text-4xl font-black text-sky-600 mb-2 uppercase text-center italic tracking-tighter leading-none">
          {mode === 'login' ? '¡HOLA!' : '¡ÚNETE!'}
        </h2>
        <p className="text-sky-300 font-bold text-center mb-8 uppercase text-[10px] tracking-widest">
           {mode === 'login' ? 'Entra en tu zona de entrenamiento' : 'Crea tu cuenta de guerrero'}
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          {mode === 'register' && (
            <>
              <Input 
                icon={<User className="text-sky-400" />} 
                placeholder="Nombre del niño/a" 
                value={formData.name}
                onChange={v => setFormData({...formData, name: v})}
              />
              <div className="grid grid-cols-2 gap-4">
                <Input 
                  icon={<Calendar className="text-sky-400" />} 
                  placeholder="Edad" 
                  type="number"
                  value={formData.age}
                  onChange={v => setFormData({...formData, age: v})}
                />
                <Input 
                  icon={<GraduationCap className="text-sky-400" />} 
                  placeholder="Curso" 
                  value={formData.grade}
                  onChange={v => setFormData({...formData, grade: v})}
                />
              </div>
              <Input 
                icon={<School className="text-sky-400" />} 
                placeholder="Centro educativo" 
                value={formData.school}
                onChange={v => setFormData({...formData, school: v})}
              />
              <div className="bg-sky-50 p-1.5 rounded-[2rem] flex gap-1 border-2 border-sky-100">
                {(['child', 'parent', 'teacher'] as const).map(r => (
                  <button
                    key={r}
                    type="button"
                    onClick={() => setFormData({...formData, role: r as any})}
                    className={`flex-1 py-3 rounded-3xl text-[10px] font-black uppercase transition-all ${
                      formData.role === r 
                        ? 'bg-sky-600 text-white shadow-lg scale-105' 
                        : 'text-sky-400 hover:text-sky-500'
                    }`}
                  >
                    {r === 'child' ? 'Niño' : r === 'parent' ? 'Padre' : 'Profe'}
                  </button>
                ))}
              </div>
            </>
          )}

          <div className="space-y-4 pt-4 border-t-2 border-sky-50">
            <Input 
              icon={<Mail className="text-sky-400" />} 
              placeholder="Correo electrónico" 
              type="email"
              value={formData.email}
              onChange={v => setFormData({...formData, email: v})}
            />
            
            <Input 
              icon={<Lock className="text-sky-400" />} 
              placeholder="Contraseña" 
              type="password"
            />
          </div>

          {mode === 'register' && <ParentalSafetySection />}

          <button
            type="submit"
            className="w-full py-5 bg-sky-600 text-white rounded-[2rem] font-black text-xl shadow-[0_8px_0_rgba(2,132,199,1)] mt-8 transition-all active:translate-y-1 active:shadow-none uppercase tracking-widest italic"
          >
            {mode === 'login' ? '¡ENTRAR AHORA!' : '¡EMPEZAR YA!'}
          </button>
        </form>
      </motion.div>
    </div>
  );
};

const Input = ({ icon, ...props }: any) => (
  <div className="relative">
    <div className="absolute left-4 top-1/2 -translate-y-1/2 z-10">{icon}</div>
    <input
      {...props}
      onChange={(e) => props.onChange?.(e.target.value)}
      className="w-full bg-sky-50 border-4 border-transparent focus:border-sky-200 focus:bg-white p-5 pl-14 rounded-3xl outline-none transition-all font-black text-sky-800 placeholder:text-sky-200"
    />
  </div>
);

export default Auth;
