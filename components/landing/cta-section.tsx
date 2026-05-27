"use client";

import Link from "next/link";
import { ArrowRight, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";

export function CTASection() {
  return (
    <section id="pricing" className="px-6 py-24 bg-secondary">
      <div className="max-w-4xl mx-auto text-center">
        {/* Icon */}
        <div className="w-20 h-20 rounded-full bg-primary flex items-center justify-center mx-auto mb-8">
          <Heart size={36} className="text-accent" fill="currentColor" />
        </div>

        {/* Headline */}
        <h2 className="text-3xl md:text-5xl font-serif font-bold text-foreground mb-6 text-balance">
          Ready to Plan Your Perfect Day?
        </h2>
        <p className="text-muted-foreground text-lg mb-10 max-w-2xl mx-auto">
          Join thousands of couples who&apos;ve already discovered the joy of stress-free wedding planning. Start for free, no credit card required.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/register">
            <Button size="lg" className="rounded-2xl px-10 py-6 text-base font-bold shadow-2xl shadow-primary/20 gap-2">
              Start Planning Free
              <ArrowRight size={18} />
            </Button>
          </Link>
          <Link href="#features">
            <Button variant="outline" size="lg" className="rounded-2xl px-10 py-6 text-base font-bold bg-card">
              Learn More
            </Button>
          </Link>
        </div>

        {/* Trust note */}
        <p className="text-sm text-muted-foreground mt-8">
          Free forever for basic features • Premium plans from $9.99/month
        </p>
      </div>
    </section>
  );
}
