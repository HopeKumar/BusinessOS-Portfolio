"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Cpu, Layers, Workflow, BarChart3 } from "lucide-react";
import { Card } from "../ui/Card";
import { ProjectDiagram } from "../ui/ProjectDiagram";
import { getProjects } from "@/lib/api";
import Link from "next/link";

export const FeaturedProjects = () => {
  const [projects, setProjects] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getProjects().then((data) => {
      setProjects(data);
      setLoading(false);
    });
  }, []);

  const getIcon = (id: string) => {
    if (id === "facultypulse") {
      return <Layers className="w-5 h-5 text-titanium-blue" />;
    } else if (id === "hope-platform") {
      return <Workflow className="w-5 h-5 text-copper" />;
    }
    return <Cpu className="w-5 h-5 text-copper" />;
  };

  if (loading) {
    return (
      <section id="work" className="py-24 sm:py-32 border-b border-borders bg-surface/5 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <span className="font-mono text-xs text-secondary-text animate-pulse">Synchronizing projects repository...</span>
        </div>
      </section>
    );
  }

  return (
    <section id="work" className="py-24 sm:py-32 border-b border-borders bg-surface/5 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Block */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-6">
          <div className="space-y-4">
            <div className="inline-flex items-center gap-2 border border-borders bg-surface/50 rounded-full px-4 py-1.5 glass-panel">
              <span className="w-2 h-2 rounded-full bg-titanium-blue" />
              <span className="font-mono text-[9px] uppercase tracking-widest text-secondary-text">
                Product Case Studies
              </span>
            </div>
            <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-primary-text">
              Engineered Deployments
            </h2>
            <p className="font-sans text-secondary-text text-sm sm:text-base max-w-xl">
              Concrete solutions constructed to solve core business friction, showing actual flows and measurable operational outcomes.
            </p>
          </div>
        </div>

        {/* Stacked Projects List */}
        <div className="space-y-16 lg:space-y-24">
          {projects.map((proj, idx) => (
            <motion.div
              key={proj.id || proj.slug}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
              className="relative"
            >
              <Card glowColor={idx % 2 === 0 ? "copper" : "blue"} className="p-6 sm:p-10 lg:p-12 overflow-hidden">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                  
                  {/* Left Column: Information */}
                  <div className="lg:col-span-6 space-y-6">
                    <div className="flex items-center gap-3">
                      <div className="p-2 border border-borders bg-background/50 rounded-md">
                        {getIcon(proj.id || proj.slug)}
                      </div>
                      <div>
                        <span className="font-mono text-[9px] text-copper uppercase tracking-wider block">
                          {proj.subtitle}
                        </span>
                        <h3 className="font-heading text-xl sm:text-2xl font-bold text-primary-text mt-0.5">
                          {proj.title}
                        </h3>
                      </div>
                    </div>

                    <p className="font-sans text-sm sm:text-base text-primary-text/90 font-medium leading-relaxed">
                      {proj.oneLiner || proj.shortDescription}
                    </p>

                    <div className="space-y-4 border-l border-borders pl-4">
                      <div>
                        <span className="font-mono text-[8px] uppercase tracking-wider text-secondary-text">
                          The Problem
                        </span>
                        <p className="font-sans text-xs text-secondary-text mt-1 leading-relaxed">
                          {proj.problem}
                        </p>
                      </div>
                      
                      <div className="grid grid-cols-2 gap-4 pt-2">
                        <div>
                          <span className="font-mono text-[8px] uppercase tracking-wider text-secondary-text">
                            My Role
                          </span>
                          <p className="font-sans text-xs text-primary-text font-semibold mt-0.5">
                            {proj.role}
                          </p>
                        </div>
                        <div>
                          <span className="font-mono text-[8px] uppercase tracking-wider text-secondary-text">
                            Key Impact
                          </span>
                          <p className="font-sans text-xs text-copper font-semibold mt-0.5">
                            {proj.metrics}
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Technologies list */}
                    <div className="flex flex-wrap gap-2 pt-2">
                      {proj.technologies && proj.technologies.map((tech: string) => (
                        <span
                          key={tech}
                          className="font-mono text-[9px] text-primary-text bg-surface-secondary border border-borders px-2.5 py-1 rounded"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    {/* CTA Button */}
                    <div className="pt-4">
                      <Link href={`/work/${proj.slug || proj.id}`}>
                        <span className="inline-flex items-center gap-2 font-heading text-xs font-bold uppercase tracking-widest text-primary-text hover:text-copper transition-colors duration-300 group cursor-pointer">
                          View Case Study
                          <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                        </span>
                      </Link>
                    </div>
                  </div>

                  {/* Right Column: Dynamic Project Preview Diagram */}
                  <div className="lg:col-span-6 w-full h-full min-h-[250px] flex items-center justify-center">
                    <ProjectDiagram projectId={proj.slug || proj.id} />
                  </div>

                </div>
              </Card>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
