import React, { useEffect, useState } from 'react';
import { Routes, Route, useNavigate, useLocation, Navigate } from 'react-router-dom';
import supabase from './lib/supabase';
import { handleGoogleRedirect } from './lib/googleAuth';
import LandingPage from './pages/LandingPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import Dashboard from './pages/Dashboard';
import ChecklistPage from './pages/ChecklistPage';
import BudgetPage from './pages/BudgetPage';
import GuestPage from './pages/GuestPage';
import SettingsPage from './pages/SettingsPage';
import BottomNav from './components/BottomNav';
import Header from './components/Header';
import { Toaster } from 'react-hot-toast';

handleGoogleRedirect();

const App = () => {
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null);
      setLoading(false);
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
      setLoading(false);
    });

    return () => subscription.unsubscribe();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#0A2619] flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-[#D4AF37] border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  const isAuthPage = ['/', '/login', '/register'].includes(location.pathname);

  return (
    <div className={`min-h-screen ${!isAuthPage ? 'pb-24' : ''} bg-[#FDFBF7] text-[#0A2619]`}>
      {!isAuthPage && <Header user={user} />}
      <Routes>
        <Route path="/" element={user ? <Navigate to="/dashboard" /> : <LandingPage />} />
        <Route path="/login" element={user ? <Navigate to="/dashboard" /> : <LoginPage />} />
        <Route path="/register" element={user ? <Navigate to="/dashboard" /> : <RegisterPage />} />
        
        <Route path="/dashboard" element={user ? <Dashboard user={user} /> : <Navigate to="/login" />} />
        <Route path="/checklist" element={user ? <ChecklistPage user={user} /> : <Navigate to="/login" />} />
        <Route path="/budget" element={user ? <BudgetPage user={user} /> : <Navigate to="/login" />} />
        <Route path="/guests" element={user ? <GuestPage user={user} /> : <Navigate to="/login" />} />
        <Route path="/settings" element={user ? <SettingsPage user={user} /> : <Navigate to="/login" />} />
      </Routes>
      {!isAuthPage && <BottomNav />}
      <Toaster position="top-center" />
    </div>
  );
};

export default App;
