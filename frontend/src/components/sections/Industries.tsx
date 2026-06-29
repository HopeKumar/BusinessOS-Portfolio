"use client";

import React from "react";
import { motion } from "framer-motion";
import { Stethoscope, HeartPulse, Home, GraduationCap, Scale, Dumbbell, ShieldAlert } from "lucide-react";
import { Card } from "../ui/Card";

export const Industries = () => {
  const industries = [
    {
      icon: <Stethoscope className="w-5 h-5 text-copper" />,
      name: "Dental",
      metric: "98% Booking Efficiency",
      outcome: "Automated patient booking & AI recall triggers that maximize chair utilization.",
    },
    {
      icon: <HeartPulse className="w-5 h-5 text-titanium-blue" />,
      name: "Healthcare",
      metric: "HIPAA-Compliant Intakes",
      outcome: "Intelligent symptom-routing and secure digital intake pipelines.",
    },
    {
      icon: <Home className="w-5 h-5 text-copper" />,
      name: "Real Estate",
      metric: "Instant Lead Engagement",
      outcome: "Self-executing lead filters, touring bookings, and dynamic asset portals.",
    },
    {
      icon: <GraduationCap className="w-5 h-5 text-titanium-blue" />,
      name: "Education",
      metric: "Custom LXP & Portals",
      outcome: "Scalable student enrollment systems and personalized digital lecture portals.",
    },
    {
      icon: <Scale className="w-5 h-5 text-copper" />,
      name: "Law",
      metric: "70% Faster Doc Analysis",
      outcome: "Secure case indexing, automated discovery prep, and billing dashboards.",
    },
    {
      icon: <Dumbbell className="w-5 h-5 text-titanium-blue" />,
      name: "Fitness",
      metric: "Automated Subscriptions",
      outcome: "Sleek membership engines, scheduling apps, and programmatic upsell sequences.",
    },
    {
      icon: <ShieldAlert className="w-5 h-5 text-copper" />,
      name: "Professional Services",
      metric: "Zero Admin Leakage",
      outcome: "Unified service dashboards, invoice triggers, and CRM custom integrations.",
    },
  ];

  return (
    <section id="industries" className="py-24 sm:py-32 border-b border-borders bg-background relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header Block */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-6">
          <div className="space-y-4 max-w-xl">
            <div className="inline-flex items-center gap-2 border border-borders bg-surface/50 rounded-full px-4 py-1.5">
              <span className="w-2 h-2 rounded-full bg-copper" />
              <span className="font-mono text-xs uppercase tracking-widest text-secondary-text">
                Sector Applications
              </span>
            </div>
            <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-primary-text">
              Targeted Industry Engines
            </h2>
          </div>
          <p className="font-sans text-secondary-text max-w-sm text-sm leading-relaxed">
            We adapt our core business operating architecture to the regulatory compliance, velocity, and volume demands of each specialized sector.
          </p>
        </div>

        {/* Industries Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {industries.map((ind, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
            >
              <Card glowColor={idx % 2 === 0 ? "copper" : "blue"} className="p-6 h-full flex flex-col justify-between hover:scale-[1.02] transition-transform duration-300">
                <div className="space-y-4">
                  {/* Icon & Title */}
                  <div className="flex items-center justify-between">
                    <div className="p-2.5 border border-borders bg-background/50 rounded-md">
                      {ind.icon}
                    </div>
                    <span className="font-mono text-[9px] text-copper uppercase tracking-wider bg-copper/5 px-2.5 py-1 rounded-full border border-copper/10">
                      {ind.metric}
                    </span>
                  </div>

                  <h3 className="font-heading text-base font-bold text-primary-text pt-2">
                    {ind.name}
                  </h3>

                  <p className="font-sans text-xs text-secondary-text leading-relaxed">
                    {ind.outcome}
                  </p>
                </div>

                <div className="border-t border-borders/20 pt-4 mt-6">
                  <span className="font-mono text-[8px] uppercase tracking-widest text-secondary-text/60">
                    System Architecture: Standardized
                  </span>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
