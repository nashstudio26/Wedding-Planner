import React from 'react';
import { NavLink } from 'react-router-dom';
import { Home, CheckSquare, Wallet, Users, Settings } from 'lucide-react';

const BottomNav = () => {
  return (
    <nav className="fixed bottom-6 left-1/2 -translate-x-1/2 w-[90%] max-w-md bg-white/80 backdrop-blur-lg border border-white/20 shadow-2xl rounded-3xl h-16 flex items-center justify-around px-4 z-50">
      <NavLink to="/dashboard" className={({ isActive }) => `flex flex-col items-center gap-1 transition-all ${isActive ? 'text-[#0A2619] scale-110' : 'text-gray-400'}`}>
        <Home size={20} />
        <span className="text-[10px] font-medium">Home</span>
      </NavLink>
      <NavLink to="/checklist" className={({ isActive }) => `flex flex-col items-center gap-1 transition-all ${isActive ? 'text-[#0A2619] scale-110' : 'text-gray-400'}`}>
        <CheckSquare size={20} />
        <span className="text-[10px] font-medium">Task</span>
      </NavLink>
      <NavLink to="/budget" className={({ isActive }) => `flex flex-col items-center gap-1 transition-all ${isActive ? 'text-[#0A2619] scale-110' : 'text-gray-400'}`}>
        <Wallet size={20} />
        <span className="text-[10px] font-medium">Budget</span>
      </NavLink>
      <NavLink to="/guests" className={({ isActive }) => `flex flex-col items-center gap-1 transition-all ${isActive ? 'text-[#0A2619] scale-110' : 'text-gray-400'}`}>
        <Users size={20} />
        <span className="text-[10px] font-medium">Guests</span>
      </NavLink>
      <NavLink to="/settings" className={({ isActive }) => `flex flex-col items-center gap-1 transition-all ${isActive ? 'text-[#0A2619] scale-110' : 'text-gray-400'}`}>
        <Settings size={20} />
        <span className="text-[10px] font-medium">Set</span>
      </NavLink>
    </nav>
  );
};

export default BottomNav;
