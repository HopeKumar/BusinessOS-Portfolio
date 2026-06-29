"use client";

import React, { useRef } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { Search, Compass, Palette, Code, CheckCircle, Rocket, BarChart } from "lucide-react";
import { Card } from "../ui/Card";

interface Step {
  name: string;
  duration: string;
  description: string;
  icon: React.ReactNode;
}

export const Process = () => {
  const steps: Step[] = [
    {
      name: "Discover",
      duration: "Week 1",
      description: "We audit your operational bottlenecks and find key automation triggers.",
      icon: <Search className="w-5 h-5 text-copper" />,
    },
    {
      name: "Plan",
      duration: "Week 2",
      description: "We design data pipelines, schemas, and specify the optimal technology stack.",
      icon: <Compass className="w-5 h-5 text-titanium-blue" />,
    },
    {
      name: "Design",
      duration: "Weeks 3-4",
      description: "We draft clean wireframes and prototype smooth, accessible interfaces.",
      icon: <Palette className="w-5 h-5 text-copper" />,
    },
    {
      name: "Build",
      duration: "Weeks 5-8",
      description: "We write strict, secure codebases, integrate APIs, and custom model logic.",
      icon: <Code className="w-5 h-5 text-titanium-blue" />,
    },
    {
      name: "Test",
      duration: "Week 9",
      description: "We execute end-to-end trials and security checks to hit perfect speed scores.",
      icon: <CheckCircle className="w-5 h-5 text-copper" />,
    },
    {
      name: "Launch",
      duration: "Week 10+",
      description: "We host your product in secure staging environments and route live keys.",
      icon: <Rocket className="w-5 h-5 text-titanium-blue" />,
    },
  ];

  const containerRef = useRef<HTMLDivElement>(null);
  
  // Track scroll progress of this section
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"],
  });

  const scaleY = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <section 
      id="process" 
      ref={containerRef}
      className="py-24 sm:py-32 border-b border-borders bg-background relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header Block */}
        <div className="max-w-3xl mb-24 space-y-4">
          <div className="inline-flex items-center gap-2 border border-borders bg-surface/50 rounded-full px-4 py-1.5 glass-panel">
            <span className="w-2 h-2 rounded-full bg-copper animate-pulse" />
            <span className="font-mono text-[9px] uppercase tracking-widest text-secondary-text">
              Operational Roadmap
            </span>
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-primary-text">
            Our Engineering Process
          </h2>
          <p className="font-sans text-secondary-text text-sm sm:text-base max-w-xl">
            A linear workflow focused on absolute technical precision, reliability, and clear target milestones.
          </p>
        </div>

        {/* Process Steps Timeline */}
        <div className="relative max-w-3xl mx-auto">
          
          {/* Vertical scroll progress bar line */}
          <div className="absolute left-8 top-0 bottom-0 w-[2px] bg-borders/40">
            <motion.div 
              style={{ scaleY, originY: 0 }}
              className="absolute inset-0 bg-gradient-to-b from-copper to-titanium-blue"
            />
          </div>

          <div className="space-y-16">
            {steps.map((step, idx) => {
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className="flex items-start gap-8 relative"
                >
                  
                  {/* Step Marker Node */}
                  <div className="w-16 h-16 rounded-full border border-borders bg-background flex items-center justify-center relative z-10 flex-shrink-0 shadow-md">
                    <motion.div 
                      className="absolute inset-0.5 rounded-full bg-surface-secondary opacity-0"
                      whileInView={{ opacity: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: idx * 0.15 }}
                    />
                    <div className="relative z-10">
                      {step.icon}
                    </div>
                  </div>

                  {/* Step Content Card */}
                  <div className="flex-1 pt-1 space-y-2">
                    <div className="flex flex-wrap items-baseline gap-2">
                      <h3 className="font-heading text-base sm:text-lg font-bold text-primary-text">
                        {step.name}
                      </h3>
                      <span className="font-mono text-[9px] uppercase tracking-wider text-copper">
                        {step.duration}
                      </span>
                    </div>
                    <p className="font-sans text-xs sm:text-sm text-secondary-text max-w-xl leading-relaxed">
                      {step.description}
                    </p>
                  </div>

                </motion.div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
};
