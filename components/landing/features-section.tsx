"use client";

import { CheckCircle2, Users, Wallet, Calendar, Heart, Bell } from "lucide-react";

const features = [
  {
    icon: CheckCircle2,
    title: "Smart Checklist",
    description: "Step-by-step guidance from proposal to 'I Do'. Never miss a detail with intelligent reminders.",
    color: "bg-primary/10 text-primary",
  },
  {
    icon: Wallet,
    title: "Budget Tracking",
    description: "Track every penny with beautiful visualizations. Stay within your limits effortlessly.",
    color: "bg-accent/10 text-accent",
  },
  {
    icon: Users,
    title: "Guest Management",
    description: "RSVP tracking, dietary preferences, and seating arrangements all in one place.",
    color: "bg-secondary text-foreground",
  },
  {
    icon: Calendar,
    title: "Timeline Planning",
    description: "Visual timeline of your wedding day. Coordinate vendors and events seamlessly.",
    color: "bg-primary/10 text-primary",
  },
  {
    icon: Heart,
    title: "Vendor Directory",
    description: "Curated list of trusted vendors. Compare, contact, and book with confidence.",
    color: "bg-accent/10 text-accent",
  },
  {
    icon: Bell,
    title: "Smart Reminders",
    description: "Intelligent notifications that keep you on track without overwhelming you.",
    color: "bg-secondary text-foreground",
  },
];

export function FeaturesSection() {
  return (
    <section id="features" className="px-6 py-24 bg-card">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-xs uppercase tracking-widest text-accent font-bold mb-4">
            Premium Features
          </p>
          <h2 className="text-3xl md:text-5xl font-serif font-bold text-foreground text-balance">
            Everything You Need
          </h2>
          <p className="text-muted-foreground mt-4 max-w-xl mx-auto">
            Powerful tools designed to make your wedding planning journey stress-free and enjoyable.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className="group bg-background p-8 rounded-3xl border border-border hover:border-accent/30 hover:shadow-xl hover:shadow-accent/5 transition-all duration-300"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className={`w-14 h-14 rounded-2xl ${feature.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                <feature.icon size={24} />
              </div>
              <h3 className="text-xl font-bold text-foreground mb-2">{feature.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
