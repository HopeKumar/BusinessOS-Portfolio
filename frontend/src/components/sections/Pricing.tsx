"use client";

import React from "react";
import { motion } from "framer-motion";
import { Check, ArrowRight } from "lucide-react";
import { Button } from "../ui/Button";
import { Card } from "../ui/Card";

export const Pricing = () => {
  const packages = [
    {
      name: "Starter Engine",
      price: "$4,500",
      period: "/month",
      outcome: "Core Operations Automator",
      features: [
        "1 Custom Premium Website / Lead Hub",
        "1 AI Chat Receptionist Integration",
        "Automated booking & lead triage",
        "n8n flow setup (up to 3 workflows)",
        "Standard latency SLA",
      ],
      glowColor: "none" as const,
      popular: false,
    },
    {
      name: "Growth Engine",
      price: "$8,500",
      period: "/month",
      outcome: "Full Business Autopilot",
      features: [
        "Everything in Starter",
        "1 Dedicated AI Phone Receptionist",
        "Advanced CRM pipeline optimization",
        "Custom database triggers & schema",
        "n8n automation (up to 10 workflows)",
        "Priority support & minor feature tweaks",
      ],
      glowColor: "copper" as const,
      popular: true,
    },
    {
      name: "Enterprise Engine",
      price: "Custom",
      period: "",
      outcome: "Bespoke Cognitive Systems",
      features: [
        "Unlimited custom website pipelines",
        "Multiple custom voice & chat agents",
        "Bespoke internal software modules",
        "Private model training & deployments",
        "Dedicated engineer & sub-hour support",
        "99.99% uptime guarantee",
      ],
      glowColor: "blue" as const,
      popular: false,
    },
  ];

  return (
    <section id="pricing" className="py-24 sm:py-32 border-b border-borders bg-surface/10 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Block */}
        <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
          <div className="inline-flex items-center gap-2 border border-borders bg-surface/50 rounded-full px-4 py-1.5 mx-auto">
            <span className="w-2 h-2 rounded-full bg-copper" />
            <span className="font-mono text-xs uppercase tracking-widest text-secondary-text">
              Investment Tiers
            </span>
          </div>

          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-primary-text">
            Outcomes Pricing Models
          </h2>
          
          <p className="font-sans text-secondary-text text-base sm:text-lg">
            Invest in business assets that yield predictable operational compounding.
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
          {packages.map((pkg, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="relative flex flex-col"
            >
              {pkg.popular && (
                <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 z-20 font-mono text-[9px] font-bold uppercase tracking-widest text-copper bg-surface border border-copper/50 px-3.5 py-1 rounded-full shadow-sm shadow-copper/10">
                  Highly Recommended
                </span>
              )}

              <Card
                glowColor={pkg.glowColor}
                className={`p-8 sm:p-10 flex flex-col justify-between h-full relative ${
                  pkg.popular ? "border-copper/50 bg-surface/60" : "bg-surface"
                }`}
              >
                <div className="space-y-6">
                  {/* Top header */}
                  <div>
                    <h3 className="font-heading text-lg font-bold text-primary-text">
                      {pkg.name}
                    </h3>
                    <p className="font-mono text-[10px] text-copper uppercase tracking-wider mt-1">
                      {pkg.outcome}
                    </p>
                  </div>

                  {/* Price */}
                  <div className="flex items-baseline gap-1 py-4 border-y border-borders/30">
                    <span className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-primary-text">
                      {pkg.price}
                    </span>
                    <span className="font-sans text-xs text-secondary-text">
                      {pkg.period}
                    </span>
                  </div>

                  {/* Feature checklist */}
                  <ul className="space-y-3 pt-2">
                    {pkg.features.map((feat, fIdx) => (
                      <li key={fIdx} className="flex gap-3 items-start text-xs sm:text-sm text-secondary-text font-sans">
                        <Check className="w-4 h-4 text-copper flex-shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Call to action */}
                <div className="pt-8 mt-8 border-t border-borders/20">
                  <a href="#contact" className="w-full block">
                    <Button variant={pkg.popular ? "primary" : "outline"} className="w-full">
                      Select Package Engine
                      <ArrowRight className="w-4 h-4 ml-1" />
                    </Button>
                  </a>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
