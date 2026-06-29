"use client";

import React, { useRef, useState, useEffect } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export const TrustedTech = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const dragRef = useRef<HTMLDivElement>(null);
  const [dragConstraints, setDragConstraints] = useState({ left: 0, right: 0 });

  const technologies = [
    "Next.js",
    "React",
    "FastAPI",
    "Python",
    "PostgreSQL",
    "Docker",
    "n8n",
    "Gemini AI",
    "Cloudflare",
    "AWS",
    "Vercel",
    "Tailwind",
    "TypeScript",
  ];

  useEffect(() => {
    const updateConstraints = () => {
      if (containerRef.current && dragRef.current) {
        const containerWidth = containerRef.current.offsetWidth;
        const dragWidth = dragRef.current.scrollWidth;
        setDragConstraints({
          left: -(dragWidth - containerWidth) - 40,
          right: 0,
        });
      }
    };

    updateConstraints();
    window.addEventListener("resize", updateConstraints);
    return () => window.removeEventListener("resize", updateConstraints);
  }, []);

  return (
    <section id="tech-stack" className="py-20 border-b border-borders bg-surface/20 overflow-hidden cursor-grab active:cursor-grabbing relative select-none">
      {/* Subtle border beam overlay */}
      <div className="absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-borders to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8">
        <p className="text-center font-mono text-[9px] uppercase tracking-widest text-secondary-text">
          Drag Carousel • Integrated Development Topology
        </p>
      </div>

      <div ref={containerRef} className="w-full overflow-hidden px-4">
        <motion.div
          ref={dragRef}
          drag="x"
          dragConstraints={dragConstraints}
          dragElastic={0.15}
          dragTransition={{ power: 0.2, timeConstant: 300 }}
          className="flex gap-6 w-max py-4 px-8"
        >
          {technologies.map((tech, idx) => (
            <motion.div
              key={tech}
              whileHover={{ scale: 1.05, y: -4 }}
              whileTap={{ scale: 0.98 }}
              className="flex items-center gap-3 border border-borders bg-surface px-8 py-5 rounded-lg font-heading font-semibold text-sm text-primary-text shadow-xl shadow-black/20 hover:border-copper/40 transition-all duration-300 relative group overflow-hidden min-w-[160px] justify-center"
            >
              {/* Card glowing reflection moving inside card */}
              <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out" />
              
              <span className="w-2 h-2 rounded-full bg-copper flex-shrink-0" />
              <span className="font-heading tracking-wider">{tech}</span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
