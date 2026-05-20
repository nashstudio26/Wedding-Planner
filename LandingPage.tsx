import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Heart, CheckCircle2, Star, ArrowRight } from 'lucide-react';
import { signInWithGoogle } from '../lib/googleAuth';

const LandingPage = () => {
  return (
    <div className="min-h-screen bg-[#FDFBF7] overflow-x-hidden">
      {/* Hero Section */}
      <section className="relative px-6 pt-20 pb-32 flex flex-col items-center text-center space-y-8">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[150%] h-[500px] bg-gradient-to-b from-[#0A2619] to-[#FDFBF7] rounded-[100%] opacity-10 blur-3xl -z-10"></div>
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-2 px-4 py-2 bg-[#F5E6D3] text-[#0A2619] rounded-full text-[10px] font-bold uppercase tracking-widest"
        >
          <Heart size={12} fill="currentColor" />
          The Best Wedding Planner 2024
        </motion.div>

        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-5xl font-serif font-bold text-[#0A2619] leading-[1.1]"
        >
          Craft Your <span className="text-[#D4AF37]">Perfect</span> Wedding Moment.
        </motion.h1>

        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-gray-500 text-sm max-w-xs leading-relaxed"
        >
          The all-in-one premium wedding planner for modern couples. Manage budget, guests, and tasks with ease.
        </motion.p>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="flex flex-col w-full gap-3 pt-4"
        >
          <Link to="/register" className="w-full bg-[#0A2619] text-white py-5 rounded-2xl font-bold shadow-2xl shadow-[#0A2619]/30 flex items-center justify-center gap-2">
            Get Started Free
            <ArrowRight size={18} />
          </Link>
          <button 
            onClick={() => signInWithGoogle()}
            className="w-full bg-white text-[#0A2619] py-5 rounded-2xl font-bold border border-gray-100 shadow-sm flex items-center justify-center gap-3"
          >
            <img src="https://www.google.com/favicon.ico" className="w-4 h-4" alt="Google" />
            Continue with Google
          </button>
        </motion.div>
      </section>

      {/* Features Preview */}
      <section className="px-6 py-20 bg-white rounded-[3rem] space-y-12 shadow-sm">
        <div className="text-center space-y-2">
          <h2 className="text-3xl font-serif font-bold text-[#0A2619]">Everything You Need</h2>
          <p className="text-gray-400 text-xs uppercase tracking-widest">Premium Features</p>
        </div>

        <div className="grid gap-6">
          {[
            { title: 'Smart Budgeting', desc: 'Track every penny and stay within your limits.', icon: <Star className="text-[#D4AF37]" /> },
            { title: 'Guest Management', desc: 'RSVP tracking and seat allocation made simple.', icon: <CheckCircle2 className="text-[#1a4a35]" /> },
            { title: 'Interactive Checklist', desc: 'Step-by-step guidance from proposal to I Do.', icon: <Heart className="text-red-400" /> },
          ].map((feature, i) => (
            <div key={i} className="bg-[#FDFBF7] p-6 rounded-[2rem] border border-[#F5E6D3]/30 flex gap-4">
              <div className="w-12 h-12 rounded-2xl bg-white flex items-center justify-center shadow-sm shrink-0">
                {feature.icon}
              </div>
              <div className="space-y-1">
                <h3 className="font-bold text-[#0A2619]">{feature.title}</h3>
                <p className="text-xs text-gray-500 leading-relaxed">{feature.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="px-6 py-12 text-center space-y-4">
        <div className="flex items-center justify-center gap-2">
          <div className="w-8 h-8 rounded-full bg-[#0A2619] flex items-center justify-center text-white text-[10px] font-bold border border-[#D4AF37]">M</div>
          <span className="font-serif font-bold text-[#0A2619]">Momentin</span>
        </div>
        <p className="text-[10px] text-gray-400 uppercase tracking-widest">
          © 2024 VowPlanner Pro • Dibuat oleh Nash Studio
        </p>
        <div className="flex justify-center gap-6 pt-4">
          <a href="#" className="text-[10px] font-bold text-gray-400 uppercase">Privacy</a>
          <a href="#" className="text-[10px] font-bold text-gray-400 uppercase">Terms</a>
          <a href="https://nash-studio-feedback-8rgr.arcada.app/" className="text-[10px] font-bold text-[#1a4a35] uppercase">Feedback</a>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
