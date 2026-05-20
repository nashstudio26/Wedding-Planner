import React, { useState, useEffect } from 'react';
import { Plus, Wallet, TrendingDown, ArrowUpRight, Filter, MoreVertical } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import toast from 'react-hot-toast';
import supabase from '../lib/supabase';

const BudgetPage = ({ user }: { user: any }) => {
  const [items, setItems] = useState<any[]>([]);
  const [wedding, setWedding] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [showAdd, setShowAdd] = useState(false);
  const [newItem, setNewItem] = useState<any>({ item_name: '', category: 'Venue', estimated_cost: '', actual_cost: 0, status: 'Estimated' });

  const categories = ['Venue', 'Catering', 'Attire', 'Music', 'Photo & Video', 'Decoration', 'Legal', 'Gifts', 'Other'];

  const fetchData = async () => {
    const { data: { session } } = await supabase.auth.getSession();
    const token = session?.access_token;
    const [wRes, bRes] = await Promise.all([
      fetch('/api/wedding', { headers: { Authorization: `Bearer ${token}` } }),
      fetch('/api/budget', { headers: { Authorization: `Bearer ${token}` } })
    ]);
    setWedding(await wRes.json());
    setItems(await bRes.json());
    setLoading(false);
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    const { data: { session } } = await supabase.auth.getSession();
    const res = await fetch('/api/budget', {
      method: 'POST',
      headers: { 
        'Content-Type': 'application/json',
        Authorization: `Bearer ${session?.access_token}`
      },
      body: JSON.stringify({
        ...newItem,
        estimated_cost: parseFloat(newItem.estimated_cost),
        actual_cost: parseFloat(newItem.actual_cost)
      })
    });
    if (res.ok) {
      toast.success('Budget item added!');
      setShowAdd(false);
      setNewItem({ item_name: '', category: 'Venue', estimated_cost: '', actual_cost: 0, status: 'Estimated' });
      fetchData();
    }
  };

  const totalEstimated = items.reduce((acc, curr) => acc + (curr.estimated_cost || 0), 0);
  const totalActual = items.reduce((acc, curr) => acc + (curr.actual_cost || 0), 0);
  const budgetLimit = wedding?.budget_total || 0;

  return (
    <div className="px-6 py-4 space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-serif font-bold text-[#0A2619]">Budget</h2>
        <button 
          onClick={() => setShowAdd(true)}
          className="w-10 h-10 rounded-2xl bg-[#0A2619] text-white flex items-center justify-center shadow-lg"
        >
          <Plus size={24} />
        </button>
      </div>

      {/* Budget Card */}
      <div className="bg-gradient-to-br from-[#0A2619] to-[#1a4a35] rounded-[2.5rem] p-8 text-white shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full -mr-10 -mt-10 blur-2xl"></div>
        <div className="relative z-10 space-y-6">
          <div>
            <p className="text-xs text-white/60 uppercase tracking-widest mb-1">Total Expenses</p>
            <h3 className="text-3xl font-serif font-bold">Rp {totalActual.toLocaleString()}</h3>
          </div>
          
          <div className="grid grid-cols-2 gap-4 pt-4 border-t border-white/10">
            <div>
              <p className="text-[10px] text-white/60 uppercase">Budget Limit</p>
              <p className="font-bold">Rp {budgetLimit.toLocaleString()}</p>
            </div>
            <div>
              <p className="text-[10px] text-white/60 uppercase">Remaining</p>
              <p className="font-bold text-[#D4AF37]">Rp {(budgetLimit - totalActual).toLocaleString()}</p>
            </div>
          </div>

          <div className="space-y-2">
            <div className="w-full bg-white/10 h-2 rounded-full overflow-hidden">
              <div 
                className="bg-[#D4AF37] h-full transition-all duration-1000" 
                style={{ width: `${Math.min((totalActual / (budgetLimit || 1)) * 100, 100)}%` }}
              ></div>
            </div>
            <div className="flex justify-between text-[10px] font-bold uppercase text-white/60">
              <span>Usage</span>
              <span>{Math.round((totalActual / (budgetLimit || 1)) * 100)}%</span>
            </div>
          </div>
        </div>
      </div>

      {/* Category Breakdown */}
      <div className="space-y-4">
        <div className="flex justify-between items-center">
          <h3 className="font-bold text-[#0A2619]">Expenses by Category</h3>
          <button className="text-[#1a4a35] text-xs font-medium">Filter</button>
        </div>
        <div className="space-y-3">
          {items.map((item) => (
            <div key={item.id} className="bg-white p-4 rounded-3xl border border-gray-50 shadow-sm flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-[#FDFBF7] flex items-center justify-center text-[#D4AF37] border border-[#F5E6D3]">
                  <Wallet size={20} />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-[#0A2619]">{item.item_name}</h4>
                  <p className="text-[10px] text-gray-500 uppercase">{item.category}</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-sm font-bold text-[#0A2619]">Rp {item.actual_cost.toLocaleString()}</p>
                <p className="text-[10px] text-gray-400">Est: Rp {item.estimated_cost.toLocaleString()}</p>
              </div>
            </div>
          ))}
        </div>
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
                <h3 className="text-xl font-bold text-[#0A2619]">Add Expense</h3>
                <button onClick={() => setShowAdd(false)} className="text-gray-400">Cancel</button>
              </div>
              <form onSubmit={handleAdd} className="space-y-4">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-gray-400 uppercase">Item Name</label>
                  <input 
                    required
                    type="text" 
                    value={newItem.item_name}
                    onChange={e => setNewItem({...newItem, item_name: e.target.value})}
                    placeholder="e.g. Wedding Hall" 
                    className="w-full bg-gray-50 border-none rounded-2xl py-4 px-4 text-sm focus:ring-2 ring-[#1a4a35]/20"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-gray-400 uppercase">Estimated Cost</label>
                    <input 
                      required
                      type="number" 
                      value={newItem.estimated_cost}
                      onChange={e => setNewItem({...newItem, estimated_cost: e.target.value})}
                      placeholder="0" 
                      className="w-full bg-gray-50 border-none rounded-2xl py-4 px-4 text-sm focus:ring-2 ring-[#1a4a35]/20"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-gray-400 uppercase">Actual Cost</label>
                    <input 
                      type="number" 
                      value={newItem.actual_cost}
                      onChange={e => setNewItem({...newItem, actual_cost: e.target.value})}
                      placeholder="0" 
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
                        onClick={() => setNewItem({...newItem, category: cat})}
                        className={`px-4 py-2 rounded-full text-xs font-medium transition-all ${newItem.category === cat ? 'bg-[#0A2619] text-white' : 'bg-gray-100 text-gray-500'}`}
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
                  Save Item
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default BudgetPage;
