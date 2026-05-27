"use client";

import Link from "next/link";
import { Calendar, Heart, ArrowRight, CheckCircle2, Users, Wallet, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";

// Mock data - in a real app this would come from Supabase
const weddingData = {
  partner1: "Sarah",
  partner2: "Michael",
  date: "2025-06-15",
  daysLeft: 127,
};

const stats = {
  tasks: { total: 32, completed: 24 },
  guests: { total: 120, confirmed: 86 },
  budget: { total: 50000000, used: 34000000 },
};

const upcomingTasks = [
  { id: 1, title: "Finalize Catering Menu", category: "Vendor Management", priority: "High", date: "Oct 24" },
  { id: 2, title: "Confirm Photographer", category: "Vendor Management", priority: "Medium", date: "Oct 28" },
  { id: 3, title: "Send Invitations", category: "Guest Management", priority: "High", date: "Nov 1" },
];

export default function DashboardPage() {
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 0,
    }).format(amount);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  };

  return (
    <div className="px-6 py-6 space-y-6">
      {/* Hero Card */}
      <div className="relative h-52 rounded-3xl overflow-hidden bg-gradient-to-br from-primary to-primary/80 p-6 text-primary-foreground shadow-xl animate-fade-in">
        <div className="absolute top-0 right-0 w-40 h-40 bg-accent/10 rounded-full -mr-16 -mt-16 blur-3xl" />
        <div className="absolute bottom-0 left-0 w-32 h-32 bg-accent/5 rounded-full -ml-16 -mb-16 blur-2xl" />
        
        <div className="relative z-10 flex flex-col h-full justify-between">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-xs text-primary-foreground/60 uppercase tracking-widest mb-1">Our Big Day</p>
              <h2 className="text-2xl font-serif font-bold">
                {weddingData.partner1} & {weddingData.partner2}
              </h2>
            </div>
            <div className="bg-white/10 backdrop-blur-md p-3 rounded-2xl">
              <Heart className="text-accent" size={20} fill="currentColor" />
            </div>
          </div>
          
          <div className="flex items-end justify-between">
            <div className="flex items-center gap-2">
              <Calendar size={16} className="text-accent" />
              <span className="text-sm font-medium">{formatDate(weddingData.date)}</span>
            </div>
            <div className="text-right">
              <p className="text-4xl font-serif font-bold leading-none">{weddingData.daysLeft}</p>
              <p className="text-xs text-primary-foreground/60 uppercase tracking-wide">Days to go</p>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Stats Grid */}
      <div className="grid grid-cols-2 gap-4">
        {/* Checklist Card */}
        <div className="bg-card p-5 rounded-3xl shadow-sm border border-border animate-fade-in animate-delay-100">
          <div className="w-11 h-11 rounded-2xl bg-primary/10 flex items-center justify-center text-primary mb-4">
            <CheckCircle2 size={22} />
          </div>
          <p className="text-xs text-muted-foreground uppercase font-bold tracking-wide">Checklist</p>
          <div className="flex items-baseline gap-1 mt-1 mb-3">
            <span className="text-2xl font-bold text-foreground">{stats.tasks.completed}</span>
            <span className="text-sm text-muted-foreground">/ {stats.tasks.total}</span>
          </div>
          <Progress value={(stats.tasks.completed / stats.tasks.total) * 100} className="h-1.5" />
        </div>

        {/* Guests Card */}
        <div className="bg-card p-5 rounded-3xl shadow-sm border border-border animate-fade-in animate-delay-200">
          <div className="w-11 h-11 rounded-2xl bg-accent/10 flex items-center justify-center text-accent mb-4">
            <Users size={22} />
          </div>
          <p className="text-xs text-muted-foreground uppercase font-bold tracking-wide">Guests</p>
          <div className="flex items-baseline gap-1 mt-1 mb-3">
            <span className="text-2xl font-bold text-foreground">{stats.guests.confirmed}</span>
            <span className="text-sm text-muted-foreground">/ {stats.guests.total}</span>
          </div>
          <Progress value={(stats.guests.confirmed / stats.guests.total) * 100} className="h-1.5 [&>div]:bg-accent" />
        </div>
      </div>

      {/* Budget Overview */}
      <div className="bg-card p-6 rounded-3xl shadow-sm border border-border animate-fade-in animate-delay-300">
        <div className="flex justify-between items-center mb-6">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-secondary flex items-center justify-center text-accent">
              <Wallet size={22} />
            </div>
            <div>
              <h3 className="font-bold text-foreground">Budget Summary</h3>
              <p className="text-xs text-muted-foreground">Track your expenses</p>
            </div>
          </div>
          <Link href="/dashboard/budget">
            <Button variant="ghost" size="icon" className="rounded-xl text-primary hover:bg-primary/10">
              <ArrowRight size={18} />
            </Button>
          </Link>
        </div>

        <div className="space-y-4">
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Total Budget</span>
            <span className="font-bold text-foreground">{formatCurrency(stats.budget.total)}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Used Amount</span>
            <span className="font-bold text-destructive">{formatCurrency(stats.budget.used)}</span>
          </div>
          <div className="pt-2">
            <Progress 
              value={(stats.budget.used / stats.budget.total) * 100} 
              className="h-3 [&>div]:bg-gradient-to-r [&>div]:from-primary [&>div]:to-accent" 
            />
            <div className="flex justify-between mt-2">
              <span className="text-xs text-muted-foreground font-bold uppercase">Progress</span>
              <span className="text-xs text-primary font-bold">
                {Math.round((stats.budget.used / stats.budget.total) * 100)}%
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Upcoming Tasks */}
      <div className="space-y-4 animate-fade-in animate-delay-400">
        <div className="flex justify-between items-center">
          <h3 className="font-bold text-foreground">Upcoming Tasks</h3>
          <Link href="/dashboard/checklist" className="text-xs text-accent font-medium hover:underline">
            View All
          </Link>
        </div>
        <div className="space-y-3">
          {upcomingTasks.map((task) => (
            <div
              key={task.id}
              className="bg-card p-4 rounded-3xl border border-border shadow-sm flex items-center gap-4 hover:shadow-md transition-shadow"
            >
              <div className="w-12 h-12 rounded-2xl bg-secondary flex flex-col items-center justify-center text-accent border border-border">
                <Clock size={14} />
                <span className="text-[9px] font-bold uppercase mt-0.5">{task.date}</span>
              </div>
              <div className="flex-1 min-w-0">
                <h4 className="text-sm font-bold text-foreground truncate">{task.title}</h4>
                <p className="text-xs text-muted-foreground">{task.category}</p>
              </div>
              <div className="w-6 h-6 rounded-full border-2 border-muted hover:border-accent cursor-pointer transition-colors" />
            </div>
          ))}
        </div>
      </div>

      {/* Feedback Button */}
      <div className="pt-4 pb-4 text-center">
        <a
          href="https://nash-studio-feedback-8rgr.arcada.app/"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-secondary rounded-full text-sm font-medium shadow-lg hover:shadow-xl transition-shadow"
        >
          Kritik & Saran
        </a>
        <p className="mt-4 text-xs text-muted-foreground uppercase tracking-widest">
          Made by Nash Studio
        </p>
      </div>
    </div>
  );
}
