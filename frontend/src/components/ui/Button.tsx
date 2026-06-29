"use client";

import React, { useRef, useState } from "react";
import { motion, HTMLMotionProps, useSpring } from "framer-motion";
import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

interface ButtonProps extends Omit<HTMLMotionProps<"button">, "children"> {
  variant?: "primary" | "secondary" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
  children?: React.ReactNode;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", children, ...props }, ref) => {
    const buttonRef = useRef<HTMLButtonElement>(null);
    
    // Magnetic springs
    const x = useSpring(0, { stiffness: 150, damping: 15 });
    const y = useSpring(0, { stiffness: 150, damping: 15 });

    function handleMouseMove(e: React.MouseEvent<HTMLButtonElement>) {
      if (!buttonRef.current) return;
      const rect = buttonRef.current.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      
      // Calculate offset distance
      const distanceX = e.clientX - centerX;
      const distanceY = e.clientY - centerY;

      // Move button by 30% of cursor distance
      x.set(distanceX * 0.35);
      y.set(distanceY * 0.35);
    }

    function handleMouseLeave() {
      x.set(0);
      y.set(0);
    }

    return (
      <motion.button
        ref={(node) => {
          // Bind both internal ref and external forwarded ref
          (buttonRef as React.MutableRefObject<HTMLButtonElement | null>).current = node;
          if (typeof ref === "function") ref(node);
          else if (ref) (ref as React.MutableRefObject<HTMLButtonElement | null>).current = node;
        }}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{ x, y }}
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.97 }}
        className={twMerge(
          clsx(
            "relative inline-flex items-center justify-center font-heading font-medium tracking-wide rounded-md transition-all duration-300 focus:outline-none focus:ring-1 focus:ring-titanium-blue/50 cursor-pointer overflow-hidden border transform-gpu",
            {
              // Primary: Luxury Titanium Blue dark industrial style
              "bg-gradient-to-r from-titanium-blue/20 to-titanium-blue/10 border-borders hover:border-titanium-blue/50 text-primary-text shadow-lg shadow-black/30":
                variant === "primary",
              // Secondary: Dark metal surface with copper highlights
              "bg-surface border-borders hover:border-copper/40 text-primary-text hover:text-copper":
                variant === "secondary",
              // Outline: Clean Technical border
              "bg-transparent border-borders hover:bg-surface/50 text-secondary-text hover:text-primary-text":
                variant === "outline",
              // Ghost: Clean minimal text
              "bg-transparent border-transparent hover:bg-surface/50 text-secondary-text hover:text-primary-text":
                variant === "ghost",
            },
            {
              "px-3 py-1.5 text-xs": size === "sm",
              "px-5 py-2.5 text-sm": size === "md",
              "px-8 py-3.5 text-base": size === "lg",
            },
            className
          )
        )}
        {...props}
      >
        {/* Subtle highlight sheen for primary buttons */}
        {variant === "primary" && (
          <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full hover:animate-[shimmer_1.5s_infinite]" />
        )}
        <span className="relative z-10 flex items-center gap-2 pointer-events-none">{children}</span>
      </motion.button>
    );
  }
);

Button.displayName = "Button";
