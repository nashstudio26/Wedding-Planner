import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Mail, Lock, ArrowRight, Github } from 'lucide-react';
import supabase from '../lib/supabase';
import toast from 'react-hot-toast';
import { signInWithGoogle } from '../lib/googleAuth';

const LoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) {
      toast.error(error.message);
    } else {
      toast.success('Welcome back!');
      navigate('/dashboard');
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-[#FDFBF7] px-6 py-12 flex flex-col justify-center">
      <div className="space-y-8">
        <div className="text-center space-y-2">
          <div className="w-16 h-16 bg-[#0A2619] rounded-[2rem] mx-auto flex items-center justify-center text-white text-2xl font-serif font-bold border-2 border-[#D4AF37] mb-4">M</div>
          <h1 className="text-3xl font-serif font-bold text-[#0A2619]">Welcome Back</h1>
          <p className="text-gray-400 text-sm">Sign in to continue planning your big day</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-4">
          <div className="space-y-2">
            <label className="text-[10px] font-bold text-gray-400 uppercase ml-2">Email Address</label>
            <div className="relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-300" size={18} />
              <input 
                required
                type="email" 
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full bg-white border-none rounded-2xl py-4 pl-12 pr-4 text-sm shadow-sm focus:ring-2 ring-[#1a4a35]/20"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-[10px] font-bold text-gray-400 uppercase ml-2">Password</label>
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-300" size={18} />
              <input 
                required
                type="password" 
                value={password}
                onChange={e => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full bg-white border-none rounded-2xl py-4 pl-12 pr-4 text-sm shadow-sm focus:ring-2 ring-[#1a4a35]/20"
              />
            </div>
          </div>

          <div className="flex justify-end">
            <button type="button" className="text-[10px] font-bold text-[#1a4a35] uppercase">Forgot Password?</button>
          </div>

          <button 
            disabled={loading}
            type="submit" 
            className="w-full bg-[#0A2619] text-white py-5 rounded-2xl font-bold shadow-xl shadow-[#0A2619]/20 flex items-center justify-center gap-2 disabled:opacity-50"
          >
            {loading ? 'Signing in...' : 'Sign In'}
            {!loading && <ArrowRight size={18} />}
          </button>
        </form>

        <div className="relative py-4">
          <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-gray-100"></div></div>
          <div className="relative flex justify-center"><span className="bg-[#FDFBF7] px-4 text-[10px] font-bold text-gray-300 uppercase">Or continue with</span></div>
        </div>

        <button 
          onClick={() => signInWithGoogle()}
          className="w-full bg-white text-[#0A2619] py-5 rounded-2xl font-bold border border-gray-100 shadow-sm flex items-center justify-center gap-3"
        >
          <img src="https://www.google.com/favicon.ico" className="w-4 h-4" alt="Google" />
          Google Account
        </button>

        <p className="text-center text-sm text-gray-400">
          Don't have an account? <Link to="/register" className="text-[#1a4a35] font-bold">Sign Up</Link>
        </p>
      </div>
    </div>
  );
};

export default LoginPage;
