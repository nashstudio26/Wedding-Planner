"use client";

import Link from "next/link";
import { Heart, ArrowRight, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

export function HeroSection() {
  return (
    <section className="relative px-6 pt-8 pb-24 flex flex-col items-center text-center">
      {/* Background gradient */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[200%] h-[600px] bg-gradient-to-b from-primary/5 to-transparent rounded-[100%] blur-3xl -z-10" />
      
      {/* Navigation */}
      <nav className="w-full max-w-6xl flex justify-between items-center mb-16">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-primary-foreground text-sm font-bold border-2 border-accent">
            M
          </div>
          <span className="font-serif font-bold text-xl text-foreground">Momentin</span>
        </div>
        <div className="hidden md:flex items-center gap-8">
          <Link href="#features" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
            Features
          </Link>
          <Link href="#testimonials" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
            Testimonials
          </Link>
          <Link href="#pricing" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
            Pricing
          </Link>
        </div>
        <Link href="/login">
          <Button variant="outline" className="rounded-full px-6">
            Sign In
          </Button>
        </Link>
      </nav>

      {/* Badge */}
      <div className="animate-fade-in inline-flex items-center gap-2 px-4 py-2 bg-secondary text-foreground rounded-full text-xs font-bold uppercase tracking-widest mb-8">
        <Sparkles size={14} className="text-accent" />
        The Best Wedding Planner 2024
      </div>

      {/* Headline */}
      <h1 className="animate-fade-in animate-delay-100 text-4xl md:text-6xl lg:text-7xl font-serif font-bold text-foreground leading-[1.1] max-w-4xl text-balance">
        Craft Your <span className="text-accent">Perfect</span> Wedding Moment
      </h1>

      {/* Subheadline */}
      <p className="animate-fade-in animate-delay-200 text-muted-foreground text-base md:text-lg max-w-xl leading-relaxed mt-6">
        The all-in-one premium wedding planner for modern couples. Manage budget, guests, and tasks with elegant simplicity.
      </p>

      {/* CTA Buttons */}
      <div className="animate-fade-in animate-delay-300 flex flex-col sm:flex-row w-full sm:w-auto gap-4 mt-10">
        <Link href="/register" className="w-full sm:w-auto">
          <Button size="lg" className="w-full sm:w-auto rounded-2xl px-8 py-6 text-base font-bold shadow-2xl shadow-primary/20 gap-2">
            Get Started Free
            <ArrowRight size={18} />
          </Button>
        </Link>
        <Link href="/login" className="w-full sm:w-auto">
          <Button variant="outline" size="lg" className="w-full sm:w-auto rounded-2xl px-8 py-6 text-base font-bold gap-3">
            <svg className="w-5 h-5" viewBox="0 0 24 24">
              <path fill="currentColor" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
              <path fill="currentColor" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
              <path fill="currentColor" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
              <path fill="currentColor" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
            </svg>
            Continue with Google
          </Button>
        </Link>
      </div>

      {/* Trust badges */}
      <div className="animate-fade-in animate-delay-400 flex items-center gap-6 mt-12 text-muted-foreground">
        <div className="flex items-center gap-2">
          <Heart size={16} className="text-accent" fill="currentColor" />
          <span className="text-xs font-medium">10K+ Couples</span>
        </div>
        <div className="w-1 h-1 rounded-full bg-border" />
        <div className="flex items-center gap-1">
          {[...Array(5)].map((_, i) => (
            <svg key={i} className="w-4 h-4 text-accent" fill="currentColor" viewBox="0 0 20 20">
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
          ))}
          <span className="text-xs font-medium ml-1">4.9/5</span>
        </div>
      </div>

      {/* Preview Image */}
      <div className="animate-slide-up animate-delay-400 relative mt-16 w-full max-w-4xl">
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent z-10 pointer-events-none" />
        <div className="relative bg-card rounded-3xl shadow-2xl shadow-primary/10 border border-border overflow-hidden p-4 md:p-8">
          {/* Mock Dashboard Preview */}
          <div className="bg-primary rounded-2xl p-6 text-primary-foreground">
            <div className="flex justify-between items-start mb-4">
              <div>
                <p className="text-xs text-primary-foreground/60 uppercase tracking-widest mb-1">Our Big Day</p>
                <h2 className="text-xl font-serif font-bold">Sarah & Michael</h2>
              </div>
              <Heart className="text-accent" size={20} fill="currentColor" />
            </div>
            <div className="flex justify-between items-end">
              <div className="flex items-center gap-2 text-sm">
                <svg className="w-4 h-4 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                June 15, 2025
              </div>
              <div className="text-right">
                <p className="text-3xl font-serif font-bold">127</p>
                <p className="text-[10px] text-primary-foreground/60 uppercase">Days to go</p>
              </div>
            </div>
          </div>
          
          {/* Stats Grid */}
          <div className="grid grid-cols-3 gap-4 mt-4">
            {[
              { label: "Tasks", value: "24/32", color: "bg-primary/10 text-primary" },
              { label: "Guests", value: "86/120", color: "bg-accent/10 text-accent" },
              { label: "Budget", value: "68%", color: "bg-secondary text-foreground" },
            ].map((stat) => (
              <div key={stat.label} className={`${stat.color} rounded-2xl p-4 text-center`}>
                <p className="text-lg font-bold">{stat.value}</p>
                <p className="text-xs opacity-70">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
