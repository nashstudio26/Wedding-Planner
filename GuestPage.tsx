import React, { useState, useEffect } from 'react';
import { Plus, Users, Search, Phone, CheckCircle, Clock, XCircle, MoreHorizontal } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import toast from 'react-hot-toast';
import supabase from '../lib/supabase';

const GuestPage = ({ user }: { user: any }) => {
  const [guests, setGuests] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [showAdd, setShowAdd] = useState(false);
  const [newGuest, setNewGuest] = useState({ name: '', category: 'Family', status: 'Pending', phone: '', seats: 1 });

  const categories = ['Family', 'Friends', 'Colleagues', 'VIP', 'Other'];
  const statuses = ['Pending', 'Confirmed', 'Declined'];

  const fetchGuests = async () => {
    const { data: { session } } = await supabase.auth.getSession();
    const res = await fetch('/api/guests', {
      headers: { Authorization: `Bearer ${session?.access_token}` }
    });
    setGuests(await res.json());
    setLoading(false);
  };

  useEffect(() => {
    fetchGuests();
  }, []);

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    const { data: { session } } = await supabase.auth.getSession();
    const res = await fetch('/api/guests', {
      method: 'POST',
      headers: { 
        'Content-Type': 'application/json',
        Authorization: `Bearer ${session?.access_token}`
      },
      body: JSON.stringify(newGuest)
    });
    if (res.ok) {
      toast.success('Guest added!');
      setShowAdd(false);
      setNewGuest({ name: '', category: 'Family', status: 'Pending', phone: '', seats: 1 });
      fetchGuests();
    }
  };

  const updateStatus = async (id: any, status: string) => {
    const { data: { session } } = await supabase.auth.getSession();
    await fetch('/api/guests', {
      method: 'PUT',
      headers: { 
        'Content-Type': 'application/json',
        Authorization: `Bearer ${session?.access_token}`
      },
      body: JSON.stringify({ id, status })
    });
    fetchGuests();
  };

  const stats = {
    total: guests.reduce((acc, curr) => acc + (curr.seats || 0), 0),
    confirmed: guests.filter(g => g.status === 'Confirmed').reduce((acc, curr) => acc + (curr.seats || 0), 0),
    pending: guests.filter(g => g.status === 'Pending').reduce((acc, curr) => acc + (curr.seats || 0), 0),
  };

  return (
    <div className="px-6 py-4 space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-serif font-bold text-[#0A2619]">Guest List</h2>
        <button 
          onClick={() => setShowAdd(true)}
          className="w-10 h-10 rounded-2xl bg-[#0A2619] text-white flex items-center justify-center shadow-lg"
        >
          <Plus size={24} />
        </button>
      </div>

      {/* Guest Stats */}
      <div className="grid grid-cols-3 gap-3">
        <div className="bg-white p-4 rounded-3xl border border-gray-50 shadow-sm text-center">
          <p className="text-[10px] text-gray-400 uppercase font-bold">Total</p>
          <p className="text-xl font-bold text-[#0A2619]">{stats.total}</p>
        </div>
        <div className="bg-[#F0F7F4] p-4 rounded-3xl border border-gray-50 shadow-sm text-center">
          <p className="text-[10px] text-[#1a4a35] uppercase font-bold">Conf.</p>
          <p className="text-xl font-bold text-[#1a4a35]">{stats.confirmed}</p>
        </div>
        <div className="bg-[#FFF9F0] p-4 rounded-3xl border border-gray-50 shadow-sm text-center">
          <p className="text-[10px] text-[#D4AF37] uppercase font-bold">Pend.</p>
          <p className="text-xl font-bold text-[#D4AF37]">{stats.pending}</p>
        </div>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
        <input 
          type="text" 
          placeholder="Search guests..." 
          className="w-full bg-white border-none rounded-2xl py-4 pl-12 pr-4 text-sm shadow-sm focus:ring-2 ring-[#1a4a35]/20"
        />
      </div>

      {/* Guest List */}
      <div className="space-y-3">
        {guests.map((guest) => (
          <div key={guest.id} className="bg-white p-4 rounded-3xl border border-gray-50 shadow-sm flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-[#FDFBF7] flex items-center justify-center text-[#D4AF37] border border-[#F5E6D3] font-bold text-lg">
                {guest.name[0]}
              </div>
              <div>
                <h4 className="text-sm font-bold text-[#0A2619]">{guest.name}</h4>
                <div className="flex items-center gap-2">
                  <span className="text-[10px] text-gray-500 uppercase">{guest.category}</span>
                  <span className="w-1 h-1 bg-gray-300 rounded-full"></span>
                  <span className="text-[10px] text-gray-500">{guest.seats} Seats</span>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button 
                onClick={() => updateStatus(guest.id, 'Confirmed')}
                className={`p-2 rounded-xl transition-colors ${guest.status === 'Confirmed' ? 'bg-[#1a4a35] text-white' : 'bg-gray-50 text-gray-300'}`}
              >
                <CheckCircle size={18} />
              </button>
              <button 
                onClick={() => updateStatus(guest.id, 'Declined')}
                className={`p-2 rounded-xl transition-colors ${guest.status === 'Declined' ? 'bg-red-500 text-white' : 'bg-gray-50 text-gray-300'}`}
              >
                <XCircle size={18} />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Add Modal */}
      <AnimatePresence>
        {showAdd && (
          <div className="fixed inset-0 z-[60] flex items-end justify-center bg-black/40 backdrop-blur-sm p-4">
            <motion.div 
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              className="w-full max-w-md bg-white rounded-t-[3rem] p-8 space-y-6 shadow-2xl"
            >
              <div className="flex justify-between items-center">
                <h3 className="text-xl font-bold text-[#0A2619]">Add Guest</h3>
                <button onClick={() => setShowAdd(false)} className="text-gray-400">Cancel</button>
              </div>
              <form onSubmit={handleAdd} className="space-y-4">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-gray-400 uppercase">Full Name</label>
                  <input 
                    required
                    type="text" 
                    value={newGuest.name}
                    onChange={e => setNewGuest({...newGuest, name: e.target.value})}
                    placeholder="e.g. John Doe" 
                    className="w-full bg-gray-50 border-none rounded-2xl py-4 px-4 text-sm focus:ring-2 ring-[#1a4a35]/20"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-gray-400 uppercase">Phone Number</label>
                    <input 
                      type="text" 
                      value={newGuest.phone}
                      onChange={e => setNewGuest({...newGuest, phone: e.target.value})}
                      placeholder="0812..." 
                      className="w-full bg-gray-50 border-none rounded-2xl py-4 px-4 text-sm focus:ring-2 ring-[#1a4a35]/20"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-gray-400 uppercase">Seats</label>
                    <input 
                      type="number" 
                      value={newGuest.seats}
                      onChange={e => setNewGuest({...newGuest, seats: parseInt(e.target.value)})}
                      className="w-full bg-gray-50 border-none rounded-2xl py-4 px-4 text-sm focus:ring-2 ring-[#1a4a35]/20"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-gray-400 uppercase">Category</label>
                  <div className="flex flex-wrap gap-2">
                    {categories.map(cat => (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => setNewGuest({...newGuest, category: cat})}
                        className={`px-4 py-2 rounded-full text-xs font-medium transition-all ${newGuest.category === cat ? 'bg-[#0A2619] text-white' : 'bg-gray-100 text-gray-500'}`}
                      >
                        {cat}
                      </button>
                    ))}
                  </div>
                </div>
                <button 
                  type="submit"
                  className="w-full bg-[#0A2619] text-white py-4 rounded-2xl font-bold shadow-lg shadow-[#0A2619]/20"
                >
                  Add to List
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default GuestPage;
