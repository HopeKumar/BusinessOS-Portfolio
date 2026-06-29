"use client";

import React, { useRef, useState } from "react";
import { motion, useMotionTemplate, useMotionValue, useSpring, HTMLMotionProps } from "framer-motion";
import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

interface CardProps extends Omit<HTMLMotionProps<"div">, "children"> {
  children: React.ReactNode;
  glowColor?: "blue" | "copper" | "none";
}

export const Card = ({
  className,
  children,
  glowColor = "none",
  ...props
}: CardProps) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [hovering, setHovering] = useState(false);

  // Mouse positions relative to viewport/card bounds
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // 3D rotation angles using springs for fluid responsiveness
  const rotateX = useSpring(0, { stiffness: 120, damping: 20 });
  const rotateY = useSpring(0, { stiffness: 120, damping: 20 });

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;

    // Position relative to card top-left
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    mouseX.set(x);
    mouseY.set(y);

    // Calculate normalized position from center (-0.5 to 0.5)
    const normX = x / width - 0.5;
    const normY = y / height - 0.5;

    // Apply rotation limits (e.g. max 8 degrees tilt)
    rotateX.set(-normY * 8);
    rotateY.set(normX * 8);
  }

  function handleMouseEnter() {
    setHovering(true);
  }

  function handleMouseLeave() {
    setHovering(false);
    rotateX.set(0);
    rotateY.set(0);
  }

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      style={{
        transformStyle: "preserve-3d",
        rotateX,
        rotateY,
      }}
      className={twMerge(
        clsx(
          "group relative overflow-hidden rounded-lg border border-borders bg-surface text-primary-text transition-all duration-300 transform-gpu",
          {
            "hover:border-titanium-blue/30": glowColor === "blue",
            "hover:border-copper/30": glowColor === "copper",
            "hover:border-secondary-text/30": glowColor === "none",
          },
          className
        )
      )}
      {...props}
    >
      {/* 1. Spotlight Gradient Reveal Layer */}
      <motion.div
        className="pointer-events-none absolute -inset-px rounded-lg opacity-0 transition duration-300 group-hover:opacity-100"
        style={{
          background: useMotionTemplate`
            radial-gradient(
              280px circle at ${mouseX}px ${mouseY}px,
              ${
                glowColor === "blue"
                  ? "rgba(59, 130, 246, 0.08)"
                  : glowColor === "copper"
                  ? "rgba(229, 161, 88, 0.08)"
                  : "rgba(158, 167, 179, 0.05)"
              },
              transparent 80%
            )
          `,
        }}
      />

      {/* 2. Border Beam highlight */}
      {glowColor !== "none" && (
        <div
          className={twMerge(
            "absolute inset-0 pointer-events-none rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-500 border border-transparent [mask-image:linear-gradient(#fff_0_0)_content-box,linear-gradient(#fff_0_0)]",
            glowColor === "blue"
              ? "bg-gradient-to-r from-titanium-blue/40 via-transparent to-titanium-blue/15"
              : "bg-gradient-to-r from-copper/40 via-transparent to-copper/15"
          )}
        />
      )}

      {/* 3. Content card container wrapping children */}
      <div 
        className="relative z-10"
        style={{
          transform: hovering ? "translateZ(10px)" : "translateZ(0px)",
          transition: "transform 0.3s ease",
        }}
      >
        {children}
      </div>
    </motion.div>
  );
};
