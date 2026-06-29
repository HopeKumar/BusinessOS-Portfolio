"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { GraduationCap, Briefcase, Award, Code, ShieldCheck } from "lucide-react";
import { Card } from "../ui/Card";
import { getTimeline } from "@/lib/api";

export const About = () => {
  const [milestones, setMilestones] = useState<any[]>([]);
  const [activeMilestone, setActiveMilestone] = useState<number>(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getTimeline().then((data) => {
      setMilestones(data);
      setLoading(false);
    });
  }, []);

  const getIcon = (iconName: string) => {
    switch (iconName?.toLowerCase()) {
      case "graduationcap":
        return <GraduationCap className="w-4 h-4 text-titanium-blue" />;
      case "briefcase":
        return <Briefcase className="w-4 h-4 text-copper" />;
      case "shieldcheck":
        return <ShieldCheck className="w-4 h-4 text-titanium-blue" />;
      case "code":
        return <Code className="w-4 h-4 text-copper" />;
      case "award":
        return <Award className="w-4 h-4 text-copper" />;
      default:
        return <Award className="w-4 h-4 text-copper" />;
    }
  };

  if (loading) {
    return (
      <section id="about" className="py-24 sm:py-32 border-b border-borders bg-background relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="font-mono text-xs text-secondary-text animate-pulse">Syncing evolutionary path logs...</span>
        </div>
      </section>
    );
  }

  return (
    <section id="about" className="py-24 sm:py-32 border-b border-borders bg-background relative overflow-hidden">
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-titanium-blue/5 rounded-full filter blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-16">
        
        {/* Top Section: About Story */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Header & Personal Info */}
          <div className="lg:col-span-5 space-y-6">
            <div className="inline-flex items-center gap-2 border border-borders bg-surface/50 rounded-full px-4 py-1.5 glass-panel">
              <span className="w-2 h-2 rounded-full bg-copper" />
              <span className="font-mono text-xs uppercase tracking-widest text-secondary-text">
                Operational Strategist
              </span>
            </div>
            <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-primary-text">
              Who I Am
            </h2>
            <p className="font-sans text-sm text-secondary-text leading-relaxed">
              I am a digital architect specializing in building secure, high-yield operational pipelines. I blend advanced AI capabilities, strict relational structures, and fast API routing into automated systems that drive bottom-line business value.
            </p>
          </div>

          {/* Details Grid */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="p-5 border border-borders bg-surface/30 rounded-lg space-y-2">
              <span className="font-mono text-[9px] uppercase tracking-wider text-copper">What I enjoy building</span>
              <p className="font-sans text-xs text-secondary-text leading-relaxed">
                Autonomous workflows, low-latency API routers, and clean interfaces that turn complex operational friction into smooth digital transactions.
              </p>
            </div>

            <div className="p-5 border border-borders bg-surface/30 rounded-lg space-y-2">
              <span className="font-mono text-[9px] uppercase tracking-wider text-titanium-blue">What I specialise in</span>
              <p className="font-sans text-xs text-secondary-text leading-relaxed">
                Connecting language reasoning models (LLMs), relational graph structures, and enterprise scheduler logic to eliminate manual admin labor.
              </p>
            </div>

            <div className="p-5 border border-borders bg-surface/30 rounded-lg space-y-2">
              <span className="font-mono text-[9px] uppercase tracking-wider text-titanium-blue">How I solve problems</span>
              <p className="font-sans text-xs text-secondary-text leading-relaxed">
                By modeling actual process bottlenecks, trimming technical jargon, and building step-by-step verified, robust, and scalable solutions.
              </p>
            </div>

            <div className="p-5 border border-borders bg-surface/30 rounded-lg space-y-2">
              <span className="font-mono text-[9px] uppercase tracking-wider text-copper">My long-term goal</span>
              <p className="font-sans text-xs text-secondary-text leading-relaxed">
                To bridge the gap between complex software engineering and actual business efficiency, constructing systems that represent digital equity.
              </p>
            </div>
          </div>

        </div>

        {/* Bottom Section: Modern Horizontal Timeline */}
        {milestones.length > 0 && (
          <div className="space-y-8 pt-8 border-t border-borders/20">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <span className="font-mono text-[9px] uppercase tracking-widest text-secondary-text block">Evolutionary Path</span>
                <h3 className="font-heading text-xl font-bold text-primary-text mt-1">Professional Milestones</h3>
              </div>
              <span className="font-mono text-[9px] text-secondary-text/80">Hover milestones to query historic logs</span>
            </div>

            {/* Horizontal Scroller container */}
            <div className="relative py-6 overflow-x-auto scrollbar-none flex items-center justify-between min-w-[700px] lg:min-w-0">
              
              {/* Background Line */}
              <div className="absolute left-0 right-0 top-1/2 -translate-y-1/2 h-[1px] bg-borders/60 z-0" />
              
              {milestones.map((ms, idx) => {
                const isActive = activeMilestone === idx;
                
                return (
                  <button
                    key={idx}
                    onMouseEnter={() => setActiveMilestone(idx)}
                    onClick={() => setActiveMilestone(idx)}
                    className="flex flex-col items-center relative z-10 focus:outline-none cursor-pointer group"
                    style={{ width: `${100 / milestones.length}%` }}
                  >
                    {/* Year Tag */}
                    <span className={`font-mono text-[10px] font-bold mb-3 transition-colors duration-300 ${
                      isActive ? "text-copper" : "text-secondary-text group-hover:text-primary-text"
                    }`}>
                      {ms.year}
                    </span>

                    {/* Node Circle */}
                    <motion.div
                      animate={{
                        scale: isActive ? 1.25 : 1,
                        borderColor: isActive ? "var(--color-copper)" : "var(--color-borders)",
                        backgroundColor: isActive ? "var(--color-background)" : "var(--color-surface)"
                      }}
                      className={`w-9 h-9 rounded-full border-2 flex items-center justify-center transition-all duration-300 relative ${
                        isActive ? "shadow-md shadow-copper/10" : "group-hover:border-secondary-text"
                      }`}
                    >
                      <div className="transition-transform duration-300 group-hover:scale-110">
                        {getIcon(ms.icon)}
                      </div>
                    </motion.div>

                    {/* Milestone category label */}
                    <span className={`font-sans text-[8px] uppercase tracking-wider mt-3 font-semibold transition-colors duration-300 ${
                      isActive ? "text-primary-text" : "text-secondary-text/60"
                    }`}>
                      {ms.category}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Active Milestone Detail Panel */}
            <div className="relative min-h-[140px] flex items-center justify-center">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeMilestone}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.3 }}
                  className="w-full max-w-2xl"
                >
                  <Card glowColor="copper" className="p-6 text-center space-y-2">
                    <div className="flex items-center justify-center gap-2">
                      <span className="font-mono text-[9px] uppercase tracking-wider text-copper">
                        {milestones[activeMilestone].category}
                      </span>
                      <span className="text-secondary-text/40">•</span>
                      <span className="font-sans text-xs font-semibold text-primary-text">
                        {milestones[activeMilestone].subtitle}
                      </span>
                    </div>
                    <h4 className="font-heading text-lg font-bold text-primary-text">
                      {milestones[activeMilestone].title}
                    </h4>
                    <p className="font-sans text-xs text-secondary-text max-w-xl mx-auto leading-relaxed">
                      {milestones[activeMilestone].details}
                    </p>
                  </Card>
                </motion.div>
              </AnimatePresence>
            </div>

          </div>
        )}

      </div>
    </section>
  );
};
