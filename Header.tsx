import React from 'react';
import { Bell, User } from 'lucide-react';

const Header = ({ user }: { user: any }) => {
  return (
    <header className="sticky top-0 bg-[#FDFBF7]/80 backdrop-blur-md z-40 px-6 py-4 flex items-center justify-between">
      <div>
        <h1 className="text-xl font-serif font-bold text-[#0A2619]">Momentin</h1>
        <p className="text-[10px] text-gray-500 uppercase tracking-widest">VowPlanner Pro</p>
      </div>
      <div className="flex items-center gap-3">
        <button className="p-2 rounded-full bg-white shadow-sm border border-gray-100">
          <Bell size={18} className="text-[#0A2619]" />
        </button>
        <div className="w-9 h-9 rounded-full bg-[#0A2619] flex items-center justify-center text-white text-xs font-bold border-2 border-[#D4AF37]">
          {user?.email?.[0].toUpperCase()}
        </div>
      </div>
    </header>
  );
};

export default Header;
