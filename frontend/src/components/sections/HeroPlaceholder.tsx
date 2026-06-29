"use client";

import React, { useRef, useState, useEffect } from "react";
import { motion, useScroll, useTransform, useMotionValue, useSpring } from "framer-motion";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { Button } from "../ui/Button";
import dynamic from "next/dynamic";

// Dynamically import 3D Canvas component to bypass SSR references
const HeroEngine = dynamic(() => import("./hero-engine/HeroEngine"), { ssr: false });

export const HeroPlaceholder = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  // Parallax mouse movements
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springX = useSpring(mouseX, { stiffness: 80, damping: 20 });
  const springY = useSpring(mouseY, { stiffness: 80, damping: 20 });

  // Transforms for layers
  const layer1X = useTransform(springX, (x) => x * 0.03);
  const layer1Y = useTransform(springY, (y) => y * 0.03);

  // Scroll dynamics
  const { scrollY } = useScroll();
  
  // Normalized scroll progress across hero section height (approx 800px)
  const [scrollProgress, setScrollProgress] = useState(0);
  const [engineActivated, setEngineActivated] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollVal = window.scrollY;
      const progress = Math.min(Math.max(scrollVal / 600, 0), 1);
      setScrollProgress(progress);
      setEngineActivated(progress >= 0.85);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollScale = useTransform(scrollY, [0, 800], [1.05, 0.85]);
  const scrollOpacity = useTransform(scrollY, [0, 800], [1, 0.3]);
  const scrollYOffset = useTransform(scrollY, [0, 800], [0, 150]);
  const pathLength = useTransform(scrollY, [100, 600], [0, 1]);

  // Reduced motion support check
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPrefersReducedMotion(mediaQuery.matches);
    const listener = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    mediaQuery.addEventListener("change", listener);
    return () => mediaQuery.removeEventListener("change", listener);
  }, []);

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    
    // Normalized position relative to center of screen
    const normX = (e.clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
    const normY = (e.clientY - (rect.top + rect.height / 2)) / (rect.height / 2);

    mouseX.set(normX);
    mouseY.set(normY);
  }

  return (
    <section 
      ref={containerRef}
      onMouseMove={handleMouseMove}
      className="relative min-h-screen flex items-center justify-center pt-24 pb-12 overflow-hidden border-b border-borders bg-background"
    >
      {/* Background Grid */}
      <motion.div 
        style={{ x: layer1X, y: layer1Y }}
        className="absolute inset-0 bg-[linear-gradient(to_right,#14181f_1px,transparent_1px),linear-gradient(to_bottom,#14181f_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_40%,#000_60%,transparent_100%)] opacity-20 pointer-events-none" 
      />

      {/* Blueprint transition connection lines */}
      <div className="absolute inset-x-0 bottom-0 top-1/2 pointer-events-none z-10">
        <svg className="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
          <motion.path
            d="M 200, 50 L 200, 300 H 400 L 400, 600"
            stroke="url(#copperGradient)"
            strokeWidth="1.5"
            style={{ pathLength }}
          />
          <motion.path
            d="M 1000, 50 L 1000, 350 H 800 L 800, 600"
            stroke="url(#blueGradient)"
            strokeWidth="1.5"
            style={{ pathLength }}
          />
          <defs>
            <linearGradient id="copperGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#E5A158" stopOpacity="0.2" />
              <stop offset="100%" stopColor="#E5A158" stopOpacity="0.8" />
            </linearGradient>
            <linearGradient id="blueGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.2" />
              <stop offset="100%" stopColor="#3B82F6" stopOpacity="0.8" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
        
        {/* Left Copy Column */}
        <motion.div 
          style={{ x: layer1X, y: layer1Y }}
          className="lg:col-span-5 flex flex-col justify-center text-left"
        >
          <div className="inline-flex items-center gap-2 border border-borders bg-surface/50 rounded-full px-4 py-1.5 mb-6 w-fit glass-panel">
            <span className="w-2 h-2 rounded-full bg-copper animate-pulse" />
            <span className="font-mono text-[9px] uppercase tracking-widest text-secondary-text">
              {engineActivated ? "Status: Activation sequence complete" : "Intelligent Business Engineering"}
            </span>
          </div>

          <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight tracking-tight text-primary-text mb-6">
            {engineActivated ? (
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-copper to-titanium-blue">
                Business Engine Activated.
              </span>
            ) : (
              <>
                We don't sell websites.
                <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-copper via-secondary-text to-titanium-blue">
                  We engineer intelligent businesses.
                </span>
              </>
            )}
          </h1>

          <p className="font-sans text-sm sm:text-base text-secondary-text max-w-xl mb-10 leading-relaxed">
            BusinessOS constructs custom AI receptionists, database pipelines, and visual software suites. We turn operational bottlenecks into high-velocity digital assets.
          </p>

          <div className="flex flex-wrap gap-4">
            <a href="#contact">
              <Button variant="primary" size="lg">
                Book Strategy Call
                <ArrowUpRight className="w-4 h-4 text-primary-text" />
              </Button>
            </a>
            <a href="#services">
              <Button variant="secondary" size="lg">
                Explore Solutions
              </Button>
            </a>
          </div>
        </motion.div>

        {/* Right Interactive 3D Canvas Viewport */}
        <div className="lg:col-span-7 h-[55vh] lg:h-[75vh] w-full flex items-center justify-center relative">
          <motion.div
            style={{
              scale: scrollScale,
              opacity: scrollOpacity,
              y: scrollYOffset,
            }}
            className="kinetic-watch-viewport w-full h-full flex items-center justify-center relative overflow-hidden group transform-gpu"
          >
            {prefersReducedMotion ? (
              // Fallback static rendering for accessibility
              <img
                src="/hero/ezgif-frame-001.jpg"
                alt="BusinessOS Kinetic Watch"
                className="w-full h-full object-contain opacity-80 mix-blend-screen"
              />
            ) : (
              <HeroEngine scrollProgress={scrollProgress} mouse={{ x: springX.get(), y: springY.get() }} />
            )}
          </motion.div>
        </div>

      </div>

      {/* Scroll Down Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 pointer-events-none z-10">
        <span className="font-mono text-[9px] uppercase tracking-widest text-secondary-text/80">Scroll to Explore</span>
        <ArrowDown className="w-4 h-4 text-copper animate-bounce" />
      </div>
    </section>
  );
};
