"use client";

import { Heart, Users, CheckCircle2, Sparkles } from "lucide-react";

const stats = [
  {
    icon: Heart,
    value: "10,000+",
    label: "Happy Couples",
    description: "Who trusted us with their big day",
  },
  {
    icon: Users,
    value: "500K+",
    label: "Guests Managed",
    description: "Seamlessly organized and tracked",
  },
  {
    icon: CheckCircle2,
    value: "2M+",
    label: "Tasks Completed",
    description: "From engagement to honeymoon",
  },
  {
    icon: Sparkles,
    value: "99%",
    label: "Satisfaction Rate",
    description: "Based on post-wedding surveys",
  },
];

export function StatsSection() {
  return (
    <section className="px-6 py-24 bg-primary text-primary-foreground relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-accent/10 rounded-full blur-3xl -mr-48 -mt-48" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl -ml-48 -mb-48" />
      
      <div className="max-w-6xl mx-auto relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-xs uppercase tracking-widest text-accent font-bold mb-4">
            Trusted Worldwide
          </p>
          <h2 className="text-3xl md:text-5xl font-serif font-bold text-balance">
            Join Thousands of Happy Couples
          </h2>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div
              key={stat.label}
              className="text-center"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="w-16 h-16 rounded-3xl bg-accent/20 flex items-center justify-center mx-auto mb-4">
                <stat.icon size={28} className="text-accent" />
              </div>
              <p className="text-4xl md:text-5xl font-serif font-bold mb-2">{stat.value}</p>
              <p className="text-lg font-medium mb-1">{stat.label}</p>
              <p className="text-sm text-primary-foreground/60">{stat.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
