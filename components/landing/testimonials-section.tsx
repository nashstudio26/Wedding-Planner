"use client";

import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Sarah & James",
    date: "June 2024",
    image: "/placeholder-user.jpg",
    quote: "Momentin made our wedding planning completely stress-free. The budget tracker alone saved us thousands!",
    rating: 5,
  },
  {
    name: "Emily & David",
    date: "August 2024",
    image: "/placeholder-user.jpg",
    quote: "The guest management feature is incredible. We knew exactly who was coming and all their preferences.",
    rating: 5,
  },
  {
    name: "Maria & John",
    date: "September 2024",
    image: "/placeholder-user.jpg",
    quote: "From our first engagement to saying 'I do', Momentin was there every step of the way. Highly recommend!",
    rating: 5,
  },
];

export function TestimonialsSection() {
  return (
    <section id="testimonials" className="px-6 py-24 bg-background">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-xs uppercase tracking-widest text-accent font-bold mb-4">
            Love Stories
          </p>
          <h2 className="text-3xl md:text-5xl font-serif font-bold text-foreground text-balance">
            What Couples Say
          </h2>
          <p className="text-muted-foreground mt-4 max-w-xl mx-auto">
            Real stories from real couples who planned their perfect day with us.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={testimonial.name}
              className="relative bg-card p-8 rounded-3xl border border-border hover:shadow-xl transition-shadow duration-300"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Quote icon */}
              <div className="absolute -top-4 -left-2 w-10 h-10 rounded-2xl bg-accent flex items-center justify-center">
                <Quote size={18} className="text-accent-foreground" />
              </div>
              
              {/* Rating */}
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} size={16} className="text-accent" fill="currentColor" />
                ))}
              </div>

              {/* Quote */}
              <p className="text-foreground leading-relaxed mb-6">
                &ldquo;{testimonial.quote}&rdquo;
              </p>

              {/* Author */}
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center">
                  <span className="text-sm font-bold text-foreground">
                    {testimonial.name.split(" & ")[0][0]}{testimonial.name.split(" & ")[1][0]}
                  </span>
                </div>
                <div>
                  <p className="font-bold text-foreground">{testimonial.name}</p>
                  <p className="text-xs text-muted-foreground">{testimonial.date}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
