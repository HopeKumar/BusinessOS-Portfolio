"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Cpu, GitBranch, ShieldCheck } from "lucide-react";
import { Card } from "../ui/Card";

export const Philosophy = () => {
  const [activeStep, setActiveStep] = useState<number>(0);

  const steps = [
    {
      title: "Input Pipeline",
      detail: "Qualifies organic traffic, handles voice streams, and formats raw unstructured inquiries.",
      metrics: "Sub-50ms Parsing",
      icon: <GitBranch className="w-5 h-5 text-copper" />,
    },
    {
      title: "Cognitive Engine",
      detail: "Routes information through localized models, semantic indexes, and database schemas.",
      metrics: "Dual Model Logic",
      icon: <Cpu className="w-5 h-5 text-titanium-blue" />,
    },
    {
      title: "Output Execution",
      detail: "Dispatches API actions, sends notifications, registers transactions, and schedules calendars.",
      metrics: "100% Autopilot",
      icon: <ShieldCheck className="w-5 h-5 text-copper" />,
    },
  ];

  return (
    <section id="philosophy" className="py-24 sm:py-32 border-b border-borders bg-background relative overflow-hidden">
      <div className="absolute top-1/3 left-1/4 w-96 h-96 bg-copper/5 rounded-full filter blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Left: Premium Storytelling Text */}
          <div className="lg:col-span-5 space-y-8">
            <div className="inline-flex items-center gap-2 border border-borders bg-surface/50 rounded-full px-4 py-1.5 glass-panel">
              <span className="w-2 h-2 rounded-full bg-titanium-blue" />
              <span className="font-mono text-[9px] uppercase tracking-widest text-secondary-text">
                Architecture Blueprint
              </span>
            </div>

            <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight text-primary-text">
              Engineering the
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-text via-secondary-text to-copper">
                Intelligent pipeline.
              </span>
            </h2>

            <p className="font-sans text-sm text-secondary-text leading-relaxed">
              Standard websites are static posters. We engineer automated pipelines that ingest traffic, process intent, and output self-executing business operations.
            </p>

            <div className="space-y-4 pt-2">
              {steps.map((step, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveStep(idx)}
                  className={`w-full text-left p-4 rounded-lg border transition-all duration-300 flex items-center justify-between focus:outline-none cursor-pointer ${
                    activeStep === idx
                      ? "bg-surface border-copper text-copper"
                      : "bg-surface/30 border-borders/50 text-secondary-text hover:border-borders hover:text-primary-text"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    {step.icon}
                    <span className="font-heading text-sm font-semibold">{step.title}</span>
                  </div>
                  <span className="font-mono text-[9px] uppercase tracking-widest text-secondary-text/80">
                    {step.metrics}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Right: SVG Diagram & Visual Representation */}
          <div className="lg:col-span-7 flex justify-center">
            <Card glowColor="copper" className="w-full p-8 flex flex-col items-center justify-center min-h-[400px]">
              
              {/* Dynamic SVG connecting pipeline */}
              <div className="w-full max-w-md aspect-video relative flex items-center justify-between">
                
                {/* SVG Connecting lines */}
                <svg className="absolute inset-0 w-full h-full pointer-events-none" fill="none">
                  <motion.path
                    d="M 50 100 Q 150 50 250 100 T 350 100"
                    stroke="#2A313C"
                    strokeWidth="2"
                    strokeDasharray="4 4"
                  />
                  <motion.path
                    d="M 50 100 Q 150 50 250 100 T 350 100"
                    stroke="#E5A158"
                    strokeWidth="2"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                      ease: "linear",
                    }}
                  />
                </svg>

                {/* Node 1: Input Traffic */}
                <motion.div
                  animate={{ scale: activeStep === 0 ? 1.1 : 1 }}
                  className={`w-16 h-16 rounded-full border flex items-center justify-center relative z-10 bg-background ${
                    activeStep === 0 ? "border-copper shadow-lg shadow-copper/20" : "border-borders"
                  }`}
                >
                  <GitBranch className={`w-6 h-6 ${activeStep === 0 ? "text-copper" : "text-secondary-text"}`} />
                  <span className="absolute -bottom-6 font-mono text-[9px] uppercase text-secondary-text tracking-widest">
                    Traffic
                  </span>
                </motion.div>

                {/* Node 2: Cognitive Processor */}
                <motion.div
                  animate={{ scale: activeStep === 1 ? 1.15 : 1, rotate: activeStep === 1 ? 360 : 0 }}
                  transition={{ rotate: { duration: 10, repeat: Infinity, ease: "linear" } }}
                  className={`w-20 h-20 rounded-full border flex items-center justify-center relative z-10 bg-background ${
                    activeStep === 1 ? "border-titanium-blue shadow-lg shadow-titanium-blue/20" : "border-borders"
                  }`}
                >
                  <Cpu className={`w-8 h-8 ${activeStep === 1 ? "text-titanium-blue" : "text-secondary-text"}`} />
                  <span className="absolute -bottom-6 font-mono text-[9px] uppercase text-secondary-text tracking-widest">
                    Cognition
                  </span>
                </motion.div>

                {/* Node 3: Output Scale */}
                <motion.div
                  animate={{ scale: activeStep === 2 ? 1.1 : 1 }}
                  className={`w-16 h-16 rounded-full border flex items-center justify-center relative z-10 bg-background ${
                    activeStep === 2 ? "border-copper shadow-lg shadow-copper/20" : "border-borders"
                  }`}
                >
                  <ShieldCheck className={`w-6 h-6 ${activeStep === 2 ? "text-copper" : "text-secondary-text"}`} />
                  <span className="absolute -bottom-6 font-mono text-[9px] uppercase text-secondary-text tracking-widest">
                    Scale
                  </span>
                </motion.div>

              </div>

              {/* Explanatory box below diagram */}
              <div className="mt-12 text-center max-w-xs space-y-2 border-t border-borders/20 pt-6 w-full">
                <span className="font-mono text-[8px] uppercase tracking-wider text-copper">
                  Active Blueprint Module
                </span>
                <h4 className="font-heading text-sm font-semibold text-primary-text">
                  {steps[activeStep].title}
                </h4>
                <p className="font-sans text-xs text-secondary-text leading-relaxed">
                  {steps[activeStep].detail}
                </p>
              </div>

            </Card>
          </div>

        </div>
      </div>
    </section>
  );
};
