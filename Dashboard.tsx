import React, { useEffect, useState } from 'react';
import { Calendar, Heart, ArrowUpRight, TrendingUp, CheckCircle2, Users, Wallet } from 'lucide-react';
import { motion } from 'framer-motion';
import supabase from '../lib/supabase';

const Dashboard = ({ user }: { user: any }) => {
  const [wedding, setWedding] = useState<any>(null);
  const [stats, setStats] = useState<any>({
    tasks: { total: 0, completed: 0 },
    budget: { total: 0, used: 0 },
    guests: { total: 0, confirmed: 0 }
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      const token = session?.access_token;

      try {
        const [wRes, cRes, bRes, gRes] = await Promise.all([
          fetch('/api/wedding', { headers: { Authorization: `Bearer ${token}` } }),
          fetch('/api/checklist', { headers: { Authorization: `Bearer ${token}` } }),
          fetch('/api/budget', { headers: { Authorization: `Bearer ${token}` } }),
          fetch('/api/guests', { headers: { Authorization: `Bearer ${token}` } })
        ]);

        const weddingData = await wRes.json();
        const checklistData = await cRes.json();
        const budgetData = await bRes.json();
        const guestData = await gRes.json();

        setWedding(weddingData);
        setStats({
          tasks: {
            total: checklistData.length,
            completed: checklistData.filter((t: any) => t.is_completed).length
          },
          budget: {
            total: weddingData?.budget_total || 0,
            used: budgetData.reduce((acc: number, curr: any) => acc + (curr.actual_cost || 0), 0)
          },
          guests: {
            total: guestData.length,
            confirmed: guestData.filter((g: any) => g.status === 'Confirmed').length
          }
        });
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const daysLeft = wedding?.wedding_date 
    ? Math.ceil((new Date(wedding.wedding_date).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24))
    : 0;

  if (loading) return <div className="p-6">Loading...</div>;

  return (
    <div className="px-6 py-4 space-y-6">
      {/* Hero Card */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative h-48 rounded-[2rem] overflow-hidden bg-gradient-to-br from-[#0A2619] to-[#1a4a35] p-6 text-white shadow-xl"
      >
        <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full -mr-10 -mt-10 blur-2xl"></div>
        <div className="relative z-10 flex flex-col h-full justify-between">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-xs text-white/60 uppercase tracking-widest mb-1">Our Big Day</p>
              <h2 className="text-2xl font-serif font-bold">
                {wedding?.partner1_name || 'Partner 1'} & {wedding?.partner2_name || 'Partner 2'}
              </h2>
            </div>
            <div className="bg-white/10 backdrop-blur-md p-2 rounded-2xl">
              <Heart className="text-[#D4AF37]" size={20} fill="#D4AF37" />
            </div>
          </div>
          
          <div className="flex items-end justify-between">
            <div className="flex items-center gap-2">
              <Calendar size={16} className="text-[#D4AF37]" />
              <span className="text-sm font-medium">
                {wedding?.wedding_date ? new Date(wedding.wedding_date).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' }) : 'Set Date'}
              </span>
            </div>
            <div className="text-right">
              <p className="text-3xl font-serif font-bold leading-none">{daysLeft}</p>
              <p className="text-[10px] text-white/60 uppercase">Days to go</p>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Quick Stats Grid */}
      <div className="grid grid-cols-2 gap-4">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white p-4 rounded-3xl shadow-sm border border-gray-50 flex flex-col gap-3"
        >
          <div className="w-10 h-10 rounded-2xl bg-[#F0F7F4] flex items-center justify-center text-[#1a4a35]">
            <CheckCircle2 size={20} />
          </div>
          <div>
            <p className="text-[10px] text-gray-500 uppercase font-bold">Checklist</p>
            <div className="flex items-baseline gap-1">
              <span className="text-xl font-bold">{stats.tasks.completed}</span>
              <span className="text-xs text-gray-400">/ {stats.tasks.total}</span>
            </div>
          </div>
          <div className="w-full bg-gray-100 h-1 rounded-full overflow-hidden">
            <div 
              className="bg-[#1a4a35] h-full transition-all duration-500" 
              style={{ width: `${(stats.tasks.completed / (stats.tasks.total || 1)) * 100}%` }}
            ></div>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white p-4 rounded-3xl shadow-sm border border-gray-50 flex flex-col gap-3"
        >
          <div className="w-10 h-10 rounded-2xl bg-[#FFF9F0] flex items-center justify-center text-[#D4AF37]">
            <Users size={20} />
          </div>
          <div>
            <p className="text-[10px] text-gray-500 uppercase font-bold">Guests</p>
            <div className="flex items-baseline gap-1">
              <span className="text-xl font-bold">{stats.guests.confirmed}</span>
              <span className="text-xs text-gray-400">/ {stats.guests.total}</span>
            </div>
          </div>
          <div className="w-full bg-gray-100 h-1 rounded-full overflow-hidden">
            <div 
              className="bg-[#D4AF37] h-full transition-all duration-500" 
              style={{ width: `${(stats.guests.confirmed / (stats.guests.total || 1)) * 100}%` }}
            ></div>
          </div>
        </motion.div>
      </div>

      {/* Budget Overview */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="bg-white p-6 rounded-[2rem] shadow-sm border border-gray-50"
      >
        <div className="flex justify-between items-center mb-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-[#FDFBF7] border border-[#F5E6D3] flex items-center justify-center text-[#D4AF37]">
              <Wallet size={20} />
            </div>
            <div>
              <h3 className="font-bold text-[#0A2619]">Budget Summary</h3>
              <p className="text-xs text-gray-500">Track your expenses</p>
            </div>
          </div>
          <button className="text-[#1a4a35] bg-[#F0F7F4] p-2 rounded-xl">
            <ArrowUpRight size={18} />
          </button>
        </div>

        <div className="space-y-4">
          <div className="flex justify-between text-sm">
            <span className="text-gray-500">Total Budget</span>
            <span className="font-bold">Rp {stats.budget.total.toLocaleString()}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-gray-500">Used Amount</span>
            <span className="font-bold text-red-500">Rp {stats.budget.used.toLocaleString()}</span>
          </div>
          <div className="pt-2">
            <div className="w-full bg-gray-100 h-3 rounded-full overflow-hidden">
              <div 
                className="bg-gradient-to-r from-[#1a4a35] to-[#D4AF37] h-full" 
                style={{ width: `${Math.min((stats.budget.used / (stats.budget.total || 1)) * 100, 100)}%` }}
              ></div>
            </div>
            <div className="flex justify-between mt-2">
              <span className="text-[10px] text-gray-400 font-bold uppercase">Progress</span>
              <span className="text-[10px] text-[#1a4a35] font-bold">
                {Math.round((stats.budget.used / (stats.budget.total || 1)) * 100)}%
              </span>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Recent Activity / Timeline */}
      <div className="space-y-4">
        <div className="flex justify-between items-center">
          <h3 className="font-bold text-[#0A2619]">Upcoming Tasks</h3>
          <button className="text-xs text-[#1a4a35] font-medium">View All</button>
        </div>
        <div className="space-y-3">
          {[1, 2].map((i) => (
            <div key={i} className="bg-white p-4 rounded-3xl border border-gray-50 shadow-sm flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-[#FDFBF7] flex flex-col items-center justify-center text-[#D4AF37] border border-[#F5E6D3]">
                <span className="text-xs font-bold">24</span>
                <span className="text-[8px] uppercase">Oct</span>
              </div>
              <div className="flex-1">
                <h4 className="text-sm font-bold text-[#0A2619]">Finalize Catering Menu</h4>
                <p className="text-[10px] text-gray-500">Vendor Management • High Priority</p>
              </div>
              <div className="w-6 h-6 rounded-full border-2 border-gray-200"></div>
            </div>
          ))}
        </div>
      </div>

      {/* Feedback Button */}
      <div className="pt-4 pb-8 text-center">
        <a 
          href="https://nash-studio-feedback-8rgr.arcada.app/" 
          target="_blank" 
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-6 py-3 bg-[#0A2619] text-[#F5E6D3] rounded-full text-sm font-medium shadow-lg"
        >
          Kritik & Saran
        </a>
        <p className="mt-4 text-[10px] text-gray-400 uppercase tracking-widest">
          Dibuat oleh Nash Studio
        </p>
      </div>
    </div>
  );
};

export default Dashboard;
