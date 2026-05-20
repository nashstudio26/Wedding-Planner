import React, { useState, useEffect } from 'react';
import { User, Bell, Shield, LogOut, ChevronRight, Heart, Calendar, Wallet } from 'lucide-react';
import supabase from '../lib/supabase';
import toast from 'react-hot-toast';

const SettingsPage = ({ user }: { user: any }) => {
  const [wedding, setWedding] = useState<any>({ partner1_name: '', partner2_name: '', wedding_date: '', budget_total: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchWedding = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      const res = await fetch('/api/wedding', {
        headers: { Authorization: `Bearer ${session?.access_token}` }
      });
      const data = await res.json();
      if (data) setWedding(data);
      setLoading(false);
    };
    fetchWedding();
  }, []);

  const handleUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    const { data: { session } } = await supabase.auth.getSession();
    const res = await fetch('/api/wedding', {
      method: 'POST',
      headers: { 
        'Content-Type': 'application/json',
        Authorization: `Bearer ${session?.access_token}`
      },
      body: JSON.stringify(wedding)
    });
    if (res.ok) toast.success('Wedding details updated!');
  };

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    window.location.href = '/';
  };

  return (
    <div className="px-6 py-4 space-y-8">
      <h2 className="text-2xl font-serif font-bold text-[#0A2619]">Settings</h2>

      {/* Profile Section */}
      <div className="flex items-center gap-4 bg-white p-6 rounded-[2rem] shadow-sm border border-gray-50">
        <div className="w-16 h-16 rounded-full bg-[#0A2619] border-4 border-[#D4AF37] flex items-center justify-center text-white text-xl font-bold">
          {user?.email?.[0].toUpperCase()}
        </div>
        <div>
          <h3 className="font-bold text-[#0A2619]">{user?.email}</h3>
          <p className="text-xs text-gray-400">Premium Plan User</p>
        </div>
      </div>

      {/* Wedding Details Form */}
      <div className="bg-white p-6 rounded-[2rem] shadow-sm border border-gray-50 space-y-6">
        <div className="flex items-center gap-2 mb-2">
          <Heart size={18} className="text-[#D4AF37]" />
          <h3 className="font-bold text-[#0A2619]">Wedding Details</h3>
        </div>
        <form onSubmit={handleUpdate} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-gray-400 uppercase">Partner 1</label>
              <input 
                type="text" 
                value={wedding.partner1_name}
                onChange={e => setWedding({...wedding, partner1_name: e.target.value})}
                className="w-full bg-gray-50 border-none rounded-xl py-3 px-4 text-sm focus:ring-2 ring-[#1a4a35]/20"
              />
            </div>
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-gray-400 uppercase">Partner 2</label>
              <input 
                type="text" 
                value={wedding.partner2_name}
                onChange={e => setWedding({...wedding, partner2_name: e.target.value})}
                className="w-full bg-gray-50 border-none rounded-xl py-3 px-4 text-sm focus:ring-2 ring-[#1a4a35]/20"
              />
            </div>
          </div>
          <div className="space-y-1">
            <label className="text-[10px] font-bold text-gray-400 uppercase">Wedding Date</label>
            <input 
              type="date" 
              value={wedding.wedding_date ? wedding.wedding_date.split('T')[0] : ''}
              onChange={e => setWedding({...wedding, wedding_date: e.target.value})}
              className="w-full bg-gray-50 border-none rounded-xl py-3 px-4 text-sm focus:ring-2 ring-[#1a4a35]/20"
            />
          </div>
          <div className="space-y-1">
            <label className="text-[10px] font-bold text-gray-400 uppercase">Budget Limit (Rp)</label>
            <input 
              type="number" 
              value={wedding.budget_total}
              onChange={e => setWedding({...wedding, budget_total: parseInt(e.target.value)})}
              className="w-full bg-gray-50 border-none rounded-xl py-3 px-4 text-sm focus:ring-2 ring-[#1a4a35]/20"
            />
          </div>
          <button type="submit" className="w-full bg-[#0A2619] text-white py-3 rounded-xl font-bold text-sm">
            Save Changes
          </button>
        </form>
      </div>

      {/* Menu Options */}
      <div className="space-y-2">
        {[
          { icon: <Bell size={18} />, label: 'Notifications', color: 'text-blue-500' },
          { icon: <Shield size={18} />, label: 'Security & Privacy', color: 'text-green-500' },
          { icon: <User size={18} />, label: 'Subscription Plan', color: 'text-purple-500' },
        ].map((item, i) => (
          <button key={i} className="w-full bg-white p-4 rounded-2xl flex items-center justify-between shadow-sm border border-gray-50">
            <div className="flex items-center gap-3">
              <div className={`p-2 rounded-xl bg-gray-50 ${item.color}`}>{item.icon}</div>
              <span className="text-sm font-medium text-[#0A2619]">{item.label}</span>
            </div>
            <ChevronRight size={16} className="text-gray-300" />
          </button>
        ))}
      </div>

      <button 
        onClick={handleSignOut}
        className="w-full bg-red-50 text-red-500 py-4 rounded-2xl flex items-center justify-center gap-2 font-bold text-sm border border-red-100"
      >
        <LogOut size={18} />
        Sign Out
      </button>

      <div className="text-center space-y-1">
        <p className="text-[10px] text-gray-400 uppercase tracking-widest">Momentin v1.0.0 Pro</p>
        <p className="text-[8px] text-gray-300">Dibuat oleh Nash Studio</p>
      </div>
    </div>
  );
};

export default SettingsPage;
