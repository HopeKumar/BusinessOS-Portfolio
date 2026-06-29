"use client";

import React from "react";
import { motion } from "framer-motion";
import { Globe, PhoneCall, Cpu, Database, Server, GitMerge } from "lucide-react";
import { Card } from "../ui/Card";

export const Services = () => {
  const services = [
    {
      icon: <Globe className="w-5 h-5 text-copper" />,
      title: "Premium Websites",
      outcome: "10x Brand Conversion",
      description: "High-performance frontend systems structured with Next.js, customized CSS layouts, and micro-interactions.",
      glowColor: "copper" as const,
    },
    {
      icon: <PhoneCall className="w-5 h-5 text-titanium-blue" />,
      title: "AI Receptionists",
      outcome: "24/7 Lead Capture",
      description: "Voice and chat cognitive agents that qualify incoming leads, schedule appointments, and dispatch alerts.",
      glowColor: "blue" as const,
    },
    {
      icon: <Cpu className="w-5 h-5 text-copper" />,
      title: "Business Automation",
      outcome: "Zero-friction Pipelines",
      description: "Integrate custom python triggers, n8n databases, API routes, and operational loops on autopilot.",
      glowColor: "copper" as const,
    },
    {
      icon: <Database className="w-5 h-5 text-titanium-blue" />,
      title: "CRM Development",
      outcome: "Compounded LTV Yields",
      description: "Bespoke database schemas, automated email reminders, and custom tracking dashboards.",
      glowColor: "blue" as const,
    },
  ];

  const flowchartNodes = [
    { label: "Voice / Chat Stream", icon: <PhoneCall className="w-4 h-4" /> },
    { label: "Semantic Parser", icon: <Cpu className="w-4 h-4" /> },
    { label: "n8n Core Dispatcher", icon: <GitMerge className="w-4 h-4" /> },
    { label: "PostgreSQL Database", icon: <Database className="w-4 h-4" /> },
    { label: "AWS Container", icon: <Server className="w-4 h-4" /> },
  ];

  return (
    <section id="services" className="py-24 sm:py-32 border-b border-borders bg-surface/10 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Block */}
        <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
          <div className="inline-flex items-center gap-2 border border-borders bg-surface/50 rounded-full px-4 py-1.5 mx-auto glass-panel">
            <span className="w-2 h-2 rounded-full bg-copper" />
            <span className="font-mono text-[9px] uppercase tracking-widest text-secondary-text">
              Solution Frameworks
            </span>
          </div>

          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-primary-text">
            Outcomes, Not Features
          </h2>
          
          <p className="font-sans text-secondary-text text-sm sm:text-base">
            We don't deliver code snippets. We construct autonomous engines designed to generate measurable business performance.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {services.map((service, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
            >
              <Card glowColor={service.glowColor} className="h-full p-6 flex flex-col justify-between">
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="p-2 border border-borders bg-background/50 rounded-md">
                      {service.icon}
                    </div>
                    <div>
                      <h3 className="font-heading text-sm font-bold text-primary-text">
                        {service.title}
                      </h3>
                      <p className="font-mono text-[8px] text-copper uppercase tracking-wider mt-0.5">
                        {service.outcome}
                      </p>
                    </div>
                  </div>

                  <p className="font-sans text-xs text-secondary-text leading-relaxed">
                    {service.description}
                  </p>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Exploded System Flowchart (Blueprint layout replacing other 40% cards) */}
        <div className="w-full">
          <Card glowColor="copper" className="p-8 sm:p-10 relative overflow-hidden">
            <div className="absolute top-4 left-4 font-mono text-[9px] text-secondary-text uppercase tracking-widest">
              Exploded Architecture Diagram • BusinessOS Agent Core
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 items-center pt-8 relative z-10">
              {flowchartNodes.map((node, idx) => (
                <div key={idx} className="relative flex flex-col items-center text-center">
                  
                  {/* Connection arrow pointing to next item */}
                  {idx < flowchartNodes.length - 1 && (
                    <div className="hidden lg:block absolute top-7 -right-4 translate-x-1/2 z-20 text-copper/60 text-xs font-semibold font-mono animate-pulse">
                      →
                    </div>
                  )}

                  <div className="p-4 border border-borders bg-background rounded-full w-14 h-14 flex items-center justify-center mb-4 relative group shadow-lg">
                    <div className="absolute inset-0 border border-dashed border-copper/30 rounded-full animate-[spin_30s_linear_infinite]" />
                    <span className="text-copper group-hover:text-titanium-blue transition-colors duration-300">
                      {node.icon}
                    </span>
                  </div>

                  <span className="font-heading text-xs font-semibold text-primary-text mb-1">
                    {node.label}
                  </span>
                  
                  <span className="font-mono text-[8px] text-secondary-text uppercase tracking-widest">
                    Node 0{idx + 1}
                  </span>
                </div>
              ))}
            </div>

          </Card>
        </div>

      </div>
    </section>
  );
};
