import React from 'react';
import { useAppContext } from '../contexts/AppContext';
import { motion } from 'motion/react';
import { FileText, Download, TrendingUp, Calendar, Zap, Footprints, Clock, BookOpen } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';

const Reports: React.FC = () => {
  const { user, activityLogs } = useAppContext();

  const data = activityLogs.slice(-7).map(log => ({
    name: new Date(log.date).toLocaleDateString('es-ES', { weekday: 'short' }).toUpperCase(),
    km: log.km,
    min: log.minutes,
  }));

  const totalKm = activityLogs.reduce((acc, curr) => acc + curr.km, 0);
  const totalMin = activityLogs.reduce((acc, curr) => acc + curr.minutes, 0);

  const omsRecommendation = "La OMS recomienda 60 min de actividad física diaria.";
  const personalTip = totalMin / Math.max(activityLogs.length, 1) < 60 
    ? "¡Hoy llevas poco movimiento! Intenta dar un pequeño paseo." 
    : "¡Excelente trabajo! Vas por buen camino.";

  return (
    <div className="p-6 pb-24 bg-sky-50 min-h-full">
      <div className="flex justify-between items-start mb-8">
        <div>
          <h2 className="text-sky-600 text-xs font-black uppercase tracking-widest mb-1 italic">Tus Estadísticas</h2>
          <h1 className="text-4xl font-black text-slate-800 tracking-tighter uppercase italic">INFORME</h1>
        </div>
        <button className="bg-white p-4 rounded-3xl shadow-sm border border-sky-100 text-sky-600 active:scale-95 transition-all">
           <Download size={24} />
        </button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-2 gap-4 mb-8">
         <div className="bg-white p-6 rounded-[2.5rem] shadow-sm border border-white">
            <Footprints className="text-sky-500 mb-2" size={24} />
            <p className="text-[10px] font-black uppercase text-slate-400 mb-1">Km Totales</p>
            <p className="text-3xl font-black text-slate-800 tracking-tighter tabular-nums">{totalKm.toFixed(1)}</p>
         </div>
         <div className="bg-white p-6 rounded-[2.5rem] shadow-sm border border-white">
            <Clock className="text-emerald-500 mb-2" size={24} />
            <p className="text-[10px] font-black uppercase text-slate-400 mb-1">Min. Totales</p>
            <p className="text-3xl font-black text-slate-800 tracking-tighter tabular-nums">{totalMin}</p>
         </div>
      </div>

      {/* Chart */}
      <div className="bg-white p-6 rounded-[3rem] shadow-md border-4 border-white mb-8">
         <div className="flex items-center gap-3 mb-8">
            <TrendingUp size={24} className="text-indigo-500" />
            <h4 className="font-black uppercase tracking-tight text-slate-800 text-sm italic">Progreso Semanal</h4>
         </div>
         <div className="h-48 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis 
                  dataKey="name" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fontSize: 10, fontWeight: 900, fill: '#64748b' }}
                  dy={10}
                />
                <Tooltip 
                  cursor={{ fill: '#f8fafc' }}
                  contentStyle={{ borderRadius: '20px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                />
                <Bar dataKey="min" radius={[10, 10, 0, 0]}>
                  {data.map((_, index) => (
                    <Cell key={`cell-${index}`} fill={index === data.length - 1 ? '#0284c7' : '#93c5fd'} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
         </div>
      </div>

      {/* Parental/Teacher Mode Indicators */}
      {user?.role !== 'child' && (
        <div className="bg-indigo-600 p-6 rounded-[2.5rem] text-white shadow-xl mb-8 relative overflow-hidden">
          <BookOpen className="absolute -bottom-4 -right-4 opacity-10" size={120} />
          <h3 className="text-xl font-black uppercase italic mb-2">Panel de Control</h3>
          <p className="text-sm font-bold opacity-90 leading-relaxed mb-6">
            Como {user?.role === 'teacher' ? 'profesor' : 'padre'}, puedes ver el progreso detallado de tus alumnos y asignar retos personalizados.
          </p>
          <button className="w-full py-4 bg-white text-indigo-600 rounded-2xl font-black uppercase text-sm shadow-lg">
             Gestionar Grupos
          </button>
        </div>
      )}

      {/* Recommendations */}
      <div className="bg-emerald-50 border-4 border-emerald-100 p-6 rounded-[2.5rem] space-y-4">
         <div className="flex items-center gap-3">
            <div className="bg-emerald-100 p-2 rounded-xl">
               <Zap size={20} className="text-emerald-600" />
            </div>
            <h4 className="font-black uppercase tracking-tight text-emerald-800 text-sm italic">Recomendaciones OMS</h4>
         </div>
         <div className="space-y-3">
            <div className="bg-white p-4 rounded-2xl border border-emerald-200">
               <p className="text-xs font-bold text-emerald-900 leading-relaxed italic">{omsRecommendation}</p>
            </div>
            <div className="bg-emerald-600 p-4 rounded-2xl shadow-md">
               <p className="text-xs font-black text-white leading-relaxed uppercase italic">{personalTip}</p>
            </div>
         </div>
      </div>

      {/* Export PDF Button (Mock) */}
      <button className="w-full mt-8 py-5 bg-slate-800 text-white rounded-[2rem] font-black uppercase text-xl shadow-xl flex items-center justify-center gap-3 active:scale-95 transition-transform">
         <Download size={24} /> EXPORTAR PDF
      </button>
    </div>
  );
};

export default Reports;
