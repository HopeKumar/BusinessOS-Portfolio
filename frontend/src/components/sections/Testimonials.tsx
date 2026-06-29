"use client";

import React from "react";
import { motion } from "framer-motion";
import { Quote, Star } from "lucide-react";
import { Card } from "../ui/Card";

export const Testimonials = () => {
  const testimonials = [
    {
      name: "Marcus Vance",
      role: "VP of Operations, DentAlliance",
      quote:
        "BusinessOS replaced our entire legacy scheduling center with their AI Receptionist and custom database integrations. Our admin overhead fell by 60% in ninety days.",
      rating: 5,
    },
    {
      name: "Evelyn Sterling",
      role: "Founder, FacultyPulse",
      quote:
        "The team's obsession with engineering quality is visible in every single layout. The analytics dashboard they built is fast, secure, and beautiful.",
      rating: 5,
    },
    {
      name: "Jared Crane",
      role: "Director of Scale, H.O.P.E.",
      quote:
        "We expected a design agency. What we got was an elite team of automation architects who rebuilt our patient pipeline from the ground up.",
      rating: 5,
    },
  ];

  return (
    <section className="py-24 sm:py-32 border-b border-borders bg-background relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Block */}
        <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
          <div className="inline-flex items-center gap-2 border border-borders bg-surface/50 rounded-full px-4 py-1.5 mx-auto">
            <span className="w-2 h-2 rounded-full bg-copper" />
            <span className="font-mono text-xs uppercase tracking-widest text-secondary-text">
              Partner Testimonials
            </span>
          </div>

          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-primary-text">
            Operational Verification
          </h2>
          
          <p className="font-sans text-secondary-text text-base sm:text-lg">
            Real outcomes validated by clinical, operational, and commercial leaders.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((test, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
            >
              <Card glowColor={idx % 2 === 0 ? "copper" : "blue"} className="p-8 h-full flex flex-col justify-between">
                <div className="space-y-6">
                  {/* Rating Stars */}
                  <div className="flex gap-1 text-copper">
                    {[...Array(test.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-copper" />
                    ))}
                  </div>

                  {/* Quote */}
                  <div className="relative">
                    <Quote className="w-8 h-8 text-borders absolute -top-4 -left-4 opacity-30 pointer-events-none" />
                    <p className="font-sans text-sm text-primary-text/90 italic leading-relaxed pl-4 relative z-10">
                      “{test.quote}”
                    </p>
                  </div>
                </div>

                {/* Author Info */}
                <div className="border-t border-borders/20 pt-6 mt-8">
                  <h4 className="font-heading text-sm font-bold text-primary-text">
                    {test.name}
                  </h4>
                  <p className="font-mono text-[9px] uppercase tracking-wider text-secondary-text mt-0.5">
                    {test.role}
                  </p>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
