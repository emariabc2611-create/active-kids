import React from 'react';
import { Outlet, NavLink } from 'react-router-dom';
import { Home, Trophy, Target, LayoutDashboard, UserCircle, Map, Sword } from 'lucide-react';
import { motion } from 'motion/react';
import { FloatingMascot } from './mascot/FloatingMascot';

const Layout: React.FC = () => {
  return (
    <div className="flex flex-col h-screen bg-sky-50 overflow-hidden">
      {/* Main Content */}
      <main className="flex-1 overflow-y-auto pb-20">
        <Outlet />
      </main>

      <FloatingMascot />

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 h-20 bg-white border-t border-sky-100 flex items-center justify-around px-4 shadow-lg z-50">
        <NavButton to="/dashboard" icon={<Home size={24} />} label="Inicio" />
        <NavButton to="/collection" icon={<Sword size={24} />} label="Criaturas" />
        <NavButton to="/capture" icon={<Map size={24} />} label="Cazar" />
        <NavButton to="/ranking" icon={<Trophy size={24} />} label="Ranking" />
        <NavButton to="/challenges" icon={<Target size={24} />} label="Retos" />
        <NavButton to="/settings" icon={<UserCircle size={24} />} label="Perfil" />
      </nav>
    </div>
  );
};

const NavButton = ({ to, icon, label }: { to: string, icon: React.ReactNode, label: string }) => (
  <NavLink
    to={to}
    className={({ isActive }) =>
      `flex flex-col items-center gap-1 transition-all ${
        isActive ? 'text-sky-600 scale-110' : 'text-slate-400'
      }`
    }
  >
    {({ isActive }) => (
      <>
        <div className={`p-2 rounded-2xl transition-colors ${isActive ? 'bg-sky-50' : ''}`}>
          {icon}
        </div>
        <span className="text-[10px] font-bold uppercase tracking-wider">{label}</span>
      </>
    )}
  </NavLink>
);

export default Layout;
