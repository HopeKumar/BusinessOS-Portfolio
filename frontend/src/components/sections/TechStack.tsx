"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Globe, Server, BrainCircuit, GitMerge, Cloud, Palette } from "lucide-react";
import { Card } from "../ui/Card";
import { getSkills } from "@/lib/api";

export const TechStack = () => {
  const [categories, setCategories] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getSkills().then((data) => {
      setCategories(data);
      setLoading(false);
    });
  }, []);

  const getIcon = (category: string) => {
    switch (category.toLowerCase()) {
      case "frontend":
        return <Globe className="w-5 h-5" />;
      case "backend":
        return <Server className="w-5 h-5" />;
      case "ai":
        return <BrainCircuit className="w-5 h-5" />;
      case "automation":
        return <GitMerge className="w-5 h-5" />;
      case "cloud":
        return <Cloud className="w-5 h-5" />;
      default:
        return <Palette className="w-5 h-5" />;
    }
  };

  if (loading) {
    return (
      <section id="tech-stack" className="py-24 sm:py-32 border-b border-borders bg-surface/5 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="font-mono text-xs text-secondary-text animate-pulse">Syncing tech stack topology...</span>
        </div>
      </section>
    );
  }

  return (
    <section id="tech-stack" className="py-24 sm:py-32 border-b border-borders bg-surface/5 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header Block */}
        <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
          <div className="inline-flex items-center gap-2 border border-borders bg-surface/50 rounded-full px-4 py-1.5 mx-auto glass-panel">
            <span className="w-2 h-2 rounded-full bg-titanium-blue" />
            <span className="font-mono text-xs uppercase tracking-widest text-secondary-text">
              Tech Stack Topology
            </span>
          </div>

          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-primary-text">
            Grouped Specialities
          </h2>
          
          <p className="font-sans text-secondary-text text-sm sm:text-base">
            We don't build random structures. We group libraries into secure operational components.
          </p>
        </div>

        {/* Skill categories grid layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {categories.map((cat, idx) => {
            const glow = cat.color === "copper" ? "copper" : "blue";
            
            return (
              <motion.div
                key={cat.category}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.05 }}
                whileHover={{ y: -4, transition: { duration: 0.2 } }}
                className="group relative"
              >
                <Card 
                  glowColor={glow} 
                  className="p-6 sm:p-8 h-full flex flex-col justify-between transition-all duration-300 group-hover:border-primary-text/20"
                >
                  <div className="space-y-6">
                    {/* Top: Icon & Title */}
                    <div className="flex items-center gap-3">
                      <div 
                        className="p-2 border border-borders bg-background/50 rounded-md transition-colors duration-300 group-hover:border-primary-text/40"
                        style={{ color: cat.color === "copper" ? "var(--color-copper)" : "var(--color-titanium-blue)" }}
                      >
                        {getIcon(cat.category)}
                      </div>
                      <h3 className="font-heading text-lg font-bold text-primary-text group-hover:text-copper transition-colors duration-300">
                        {cat.category}
                      </h3>
                    </div>

                    <p className="font-sans text-xs text-secondary-text leading-relaxed">
                      {cat.description}
                    </p>

                    {/* Skill Tags */}
                    <div className="flex flex-wrap gap-2 pt-2">
                      {cat.skills && cat.skills.map((skill: string) => (
                        <span
                          key={skill}
                          className="font-mono text-[9px] text-primary-text bg-background border border-borders/80 px-2.5 py-1 rounded transition-colors duration-300 group-hover:border-borders"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="border-t border-borders/20 pt-4 mt-6 flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                    <span className="font-mono text-[8px] uppercase tracking-widest text-secondary-text/80">
                      Capability Verified
                    </span>
                  </div>

                </Card>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
