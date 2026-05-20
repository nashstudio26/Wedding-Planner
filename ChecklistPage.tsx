import React, { useState, useEffect } from 'react';
import { Plus, Trash2, CheckCircle2, Circle, Search, Filter } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import toast from 'react-hot-toast';
import supabase from '../lib/supabase';

const ChecklistPage = ({ user }: { user: any }) => {
  const [tasks, setTasks] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [showAdd, setShowAdd] = useState(false);
  const [newTask, setNewTask] = useState({ title: '', category: 'Catering' });

  const categories = ['Catering', 'Venue', 'Decoration', 'Attire', 'Guest List', 'Legal', 'Other'];

  const fetchTasks = async () => {
    const { data: { session } } = await supabase.auth.getSession();
    const res = await fetch('/api/checklist', {
      headers: { Authorization: `Bearer ${session?.access_token}` }
    });
    const data = await res.json();
    setTasks(data);
    setLoading(false);
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    const { data: { session } } = await supabase.auth.getSession();
    const res = await fetch('/api/checklist', {
      method: 'POST',
      headers: { 
        'Content-Type': 'application/json',
        Authorization: `Bearer ${session?.access_token}`
      },
      body: JSON.stringify(newTask)
    });
    if (res.ok) {
      toast.success('Task added!');
      setNewTask({ title: '', category: 'Catering' });
      setShowAdd(false);
      fetchTasks();
    }
  };

  const toggleTask = async (id: any, currentStatus: boolean) => {
    const { data: { session } } = await supabase.auth.getSession();
    await fetch('/api/checklist', {
      method: 'PUT',
      headers: { 
        'Content-Type': 'application/json',
        Authorization: `Bearer ${session?.access_token}`
      },
      body: JSON.stringify({ id, is_completed: !currentStatus })
    });
    fetchTasks();
  };

  const deleteTask = async (id: any) => {
    const { data: { session } } = await supabase.auth.getSession();
    await fetch('/api/checklist', {
      method: 'DELETE',
      headers: { 
        'Content-Type': 'application/json',
        Authorization: `Bearer ${session?.access_token}`
      },
      body: JSON.stringify({ id })
    });
    toast.error('Task deleted');
    fetchTasks();
  };

  return (
    <div className="px-6 py-4 space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-serif font-bold text-[#0A2619]">Checklist</h2>
        <button 
          onClick={() => setShowAdd(true)}
          className="w-10 h-10 rounded-2xl bg-[#0A2619] text-white flex items-center justify-center shadow-lg"
        >
          <Plus size={24} />
        </button>
      </div>

      {/* Search & Filter */}
      <div className="flex gap-3">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
          <input 
            type="text" 
            placeholder="Search tasks..." 
            className="w-full bg-white border-none rounded-2xl py-3 pl-10 pr-4 text-sm shadow-sm focus:ring-2 ring-[#1a4a35]/20"
          />
        </div>
        <button className="w-12 h-12 rounded-2xl bg-white flex items-center justify-center shadow-sm text-gray-400">
          <Filter size={18} />
        </button>
      </div>

      {/* Stats */}
      <div className="bg-[#1a4a35] rounded-[2rem] p-6 text-white flex justify-between items-center">
        <div>
          <p className="text-xs text-white/60 uppercase tracking-widest">Progress</p>
          <h3 className="text-2xl font-bold">
            {tasks.filter(t => t.is_completed).length} / {tasks.length}
          </h3>
          <p className="text-[10px] text-white/60 mt-1">Tasks completed</p>
        </div>
        <div className="relative w-16 h-16">
          <svg className="w-full h-full" viewBox="0 0 36 36">
            <path
              className="text-white/10"
              strokeDasharray="100, 100"
              stroke="currentColor"
              strokeWidth="3"
              fill="none"
              d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
            />
            <path
              className="text-[#D4AF37]"
              strokeDasharray={`${(tasks.filter(t => t.is_completed).length / (tasks.length || 1)) * 100}, 100`}
              stroke="currentColor"
              strokeWidth="3"
              strokeLinecap="round"
              fill="none"
              d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
            />
          </svg>
          <div className="absolute inset-0 flex items-center justify-center text-[10px] font-bold">
            {Math.round((tasks.filter(t => t.is_completed).length / (tasks.length || 1)) * 100)}%
          </div>
        </div>
      </div>

      {/* List */}
      <div className="space-y-3">
        {loading ? (
          <div className="text-center py-10 text-gray-400">Loading tasks...</div>
        ) : tasks.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-[2rem] border border-dashed border-gray-200">
            <p className="text-gray-400 text-sm">No tasks yet</p>
          </div>
        ) : (
          tasks.map((task) => (
            <motion.div 
              layout
              key={task.id} 
              className={`bg-white p-4 rounded-3xl border border-gray-50 shadow-sm flex items-center gap-4 transition-all ${task.is_completed ? 'opacity-60' : ''}`}
            >
              <button 
                onClick={() => toggleTask(task.id, task.is_completed)}
                className={`transition-colors ${task.is_completed ? 'text-[#1a4a35]' : 'text-gray-300'}`}
              >
                {task.is_completed ? <CheckCircle2 size={24} /> : <Circle size={24} />}
              </button>
              <div className="flex-1">
                <h4 className={`text-sm font-bold ${task.is_completed ? 'line-through text-gray-400' : 'text-[#0A2619]'}`}>
                  {task.title}
                </h4>
                <p className="text-[10px] text-gray-500 uppercase font-bold tracking-wider">{task.category}</p>
              </div>
              <button 
                onClick={() => deleteTask(task.id)}
                className="text-red-200 hover:text-red-500 transition-colors"
              >
                <Trash2 size={18} />
              </button>
            </motion.div>
          ))
        )}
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
                <h3 className="text-xl font-bold text-[#0A2619]">Add New Task</h3>
                <button onClick={() => setShowAdd(false)} className="text-gray-400">Cancel</button>
              </div>
              <form onSubmit={handleAdd} className="space-y-4">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-gray-400 uppercase">Task Title</label>
                  <input 
                    required
                    type="text" 
                    value={newTask.title}
                    onChange={e => setNewTask({...newTask, title: e.target.value})}
                    placeholder="e.g. Choose Wedding Cake" 
                    className="w-full bg-gray-50 border-none rounded-2xl py-4 px-4 text-sm focus:ring-2 ring-[#1a4a35]/20"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-gray-400 uppercase">Category</label>
                  <div className="flex flex-wrap gap-2">
                    {categories.map(cat => (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => setNewTask({...newTask, category: cat})}
                        className={`px-4 py-2 rounded-full text-xs font-medium transition-all ${newTask.category === cat ? 'bg-[#0A2619] text-white' : 'bg-gray-100 text-gray-500'}`}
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
                  Create Task
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ChecklistPage;
