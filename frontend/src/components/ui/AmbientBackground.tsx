"use client";

import React, { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export const AmbientBackground = () => {
  const [mounted, setMounted] = useState(false);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springX = useSpring(mouseX, { stiffness: 100, damping: 30 });
  const springY = useSpring(mouseY, { stiffness: 100, damping: 30 });

  useEffect(() => {
    setMounted(true);
    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [mouseX, mouseY]);

  if (!mounted) return null;

  return (
    <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden bg-background">
      {/* 1. Moving Grid Layer */}
      <div 
        className="absolute inset-0 bg-[linear-gradient(to_right,#14181f_1px,transparent_1px),linear-gradient(to_bottom,#14181f_1px,transparent_1px)] bg-[size:4rem_4rem] animate-[grid-move_40s_linear_infinite] opacity-35" 
        style={{
          maskImage: "radial-gradient(circle at 50% 50%, black, transparent 85%)",
          WebkitMaskImage: "radial-gradient(circle at 50% 50%, black, transparent 85%)"
        }}
      />

      {/* 2. Interactive Spotlight Glow (following cursor) */}
      <motion.div
        className="absolute -left-[250px] -top-[250px] w-[500px] h-[500px] rounded-full mix-blend-screen opacity-15 filter blur-[80px]"
        style={{
          x: springX,
          y: springY,
          background: "radial-gradient(circle, rgba(229, 161, 88, 0.15) 0%, rgba(59, 130, 246, 0.1) 50%, transparent 100%)",
        }}
      />

      {/* 3. Static Ambient Lighting Nodes */}
      <div className="absolute top-1/4 left-1/10 w-96 h-96 rounded-full bg-copper/5 filter blur-[100px] mix-blend-screen" />
      <div className="absolute bottom-1/4 right-1/10 w-96 h-96 rounded-full bg-titanium-blue/5 filter blur-[100px] mix-blend-screen" />

      {/* 4. Film Grain Noise Layer */}
      <div className="absolute inset-0 noise-overlay" />
    </div>
  );
};
