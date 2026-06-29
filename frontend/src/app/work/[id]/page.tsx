"use client";

import React, { use, useState, useEffect } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, AlertTriangle, CheckCircle2, Lightbulb } from "lucide-react";
import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { AmbientBackground } from "@/components/ui/AmbientBackground";
import { ProjectDiagram } from "@/components/ui/ProjectDiagram";
import { Card } from "@/components/ui/Card";
import { getCaseStudy } from "@/lib/api";

export default function CaseStudyPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = use(params);
  const id = resolvedParams.id;

  const [project, setProject] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getCaseStudy(id).then((data) => {
      setProject(data);
      setLoading(false);
    });
  }, [id]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30, filter: "blur(4px)" },
    visible: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] as const } },
  };

  if (loading) {
    return (
      <div className="flex flex-col min-h-screen bg-background text-primary-text selection:bg-titanium-blue/20 selection:text-white relative z-10">
        <AmbientBackground />
        <Navbar />
        <main className="flex-1 flex items-center justify-center pt-32">
          <span className="font-mono text-xs text-secondary-text animate-pulse">Decompressing Case Study state...</span>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-screen bg-background text-primary-text selection:bg-titanium-blue/20 selection:text-white relative z-10">
      <AmbientBackground />
      <Navbar />

      <main className="flex-1 pt-32 pb-24 relative z-10">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16"
        >
          {/* Back button */}
          <motion.div variants={itemVariants} className="flex justify-between items-center">
            <Link href="/#work" className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-secondary-text hover:text-primary-text transition-colors duration-300">
              <ArrowLeft className="w-3.5 h-3.5" />
              Back to Portfolio
            </Link>
            
            <div className="inline-flex items-center gap-2 border border-borders bg-surface/50 rounded-full px-4 py-1.5 glass-panel">
              <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ backgroundColor: project.color || "#E5A158" }} />
              <span className="font-mono text-[9px] uppercase tracking-widest text-secondary-text">
                Product Engineering Study
              </span>
            </div>
          </motion.div>

          {/* Hero Section */}
          <motion.div variants={itemVariants} className="space-y-6 text-left border-b border-borders/40 pb-10">
            <span className="font-mono text-xs uppercase tracking-widest text-secondary-text" style={{ color: project.color || "#E5A158" }}>
              {project.subtitle || "Autonomous Solution"}
            </span>
            <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-primary-text leading-tight">
              {project.title}
            </h1>
            
            <p className="font-sans text-lg text-secondary-text max-w-2xl leading-relaxed">
              {project.overview}
            </p>

            {/* Performance metrics header banner */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6">
              <div className="p-4 border border-borders bg-surface/40 rounded-lg">
                <span className="font-mono text-[8px] uppercase tracking-wider text-secondary-text block">Role & Authority</span>
                <span className="font-heading text-sm font-semibold text-primary-text mt-1 block">{project.role || "Lead Engineer"}</span>
              </div>
              <div className="p-4 border border-borders bg-surface/40 rounded-lg">
                <span className="font-mono text-[8px] uppercase tracking-wider text-secondary-text block">Performance Outcome</span>
                <span className="font-heading text-sm font-semibold text-primary-text mt-1 block" style={{ color: project.color || "#E5A158" }}>{project.metrics || "Optimized"}</span>
              </div>
              <div className="p-4 border border-borders bg-surface/40 rounded-lg">
                <span className="font-mono text-[8px] uppercase tracking-wider text-secondary-text block">ROI Impact</span>
                <span className="font-heading text-sm font-semibold text-primary-text mt-1 block" style={{ color: project.color || "#E5A158" }}>{project.roi || "10x Yield"}</span>
              </div>
            </div>
          </motion.div>

          {/* Problem & Solution block */}
          <motion.div variants={itemVariants} className="grid grid-cols-1 md:grid-cols-2 gap-10">
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-primary-text">
                <AlertTriangle className="w-5 h-5 text-amber-500" />
                <h2 className="font-heading text-lg font-bold">The Problem</h2>
              </div>
              <p className="font-sans text-sm text-secondary-text leading-relaxed">
                {project.problem}
              </p>
            </div>

            <div className="space-y-4">
              <div className="flex items-center gap-2 text-primary-text">
                <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                <h2 className="font-heading text-lg font-bold">The Solution</h2>
              </div>
              <p className="font-sans text-sm text-secondary-text leading-relaxed">
                {project.solution}
              </p>
            </div>
          </motion.div>

          {/* Flow diagram section */}
          <motion.div variants={itemVariants} className="space-y-6">
            <h2 className="font-heading text-xl font-bold text-primary-text text-left">
              How It Works
            </h2>
            <ProjectDiagram projectId={project.projectSlug || project.id} />
          </motion.div>

          {/* Tech Stack used */}
          {project.techs && (
            <motion.div variants={itemVariants} className="space-y-4">
              <h2 className="font-heading text-lg font-bold text-primary-text">Technologies Engaged</h2>
              <div className="flex flex-wrap gap-2">
                {project.techs.map((tech: string) => (
                  <span
                    key={tech}
                    className="font-mono text-xs text-primary-text bg-surface-secondary border border-borders px-4 py-1.5 rounded-full"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </motion.div>
          )}

          {/* Challenges & What I learned */}
          <motion.div variants={itemVariants} className="grid grid-cols-1 md:grid-cols-2 gap-10 border-t border-borders/30 pt-10">
            <div className="space-y-4">
              <h2 className="font-heading text-lg font-bold text-primary-text">Critical Challenges</h2>
              <p className="font-sans text-sm text-secondary-text leading-relaxed">
                {project.challenges}
              </p>
            </div>

            <div className="space-y-4">
              <div className="flex items-center gap-2 text-primary-text">
                <Lightbulb className="w-5 h-5 text-copper" />
                <h2 className="font-heading text-lg font-bold">Key Insights & Takeaways</h2>
              </div>
              <p className="font-sans text-sm text-secondary-text leading-relaxed">
                {project.lessonsLearned || project.whatILearned}
              </p>
            </div>
          </motion.div>

          {/* Results Summary Card */}
          {project.results && (
            <motion.div variants={itemVariants}>
              <Card glowColor={project.color === "#3B82F6" ? "blue" : "copper"} className="p-8 text-center space-y-4">
                <span className="font-mono text-[9px] uppercase tracking-widest text-secondary-text">Verification Audit</span>
                <h3 className="font-heading text-2xl font-bold text-primary-text">Project Outcome & Metrics</h3>
                <p className="font-sans text-sm text-secondary-text max-w-xl mx-auto leading-relaxed">
                  {project.results}
                </p>
              </Card>
            </motion.div>
          )}

          {/* Next project router block */}
          {project.nextId && (
            <motion.div variants={itemVariants} className="border-t border-borders/30 pt-10 flex items-center justify-between">
              <span className="font-sans text-xs text-secondary-text">
                Finished reading?
              </span>
              
              <Link href={`/work/${project.nextId}`}>
                <span className="inline-flex items-center gap-2 font-heading text-sm font-bold text-primary-text hover:text-copper transition-colors duration-300 group cursor-pointer">
                  Next Project: {project.nextTitle}
                  <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                </span>
              </Link>
            </motion.div>
          )}

        </motion.div>
      </main>

      <Footer />
    </div>
  );
}
