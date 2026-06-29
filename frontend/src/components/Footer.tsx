"use client";

import React from "react";
import { ArrowUp } from "lucide-react";

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  const handleScrollTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-background border-t border-borders py-12 sm:py-16 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top row */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center border-b border-borders/30 pb-10 mb-10 gap-8">
          <div>
            <span className="font-heading font-bold text-base tracking-wider text-primary-text">
              BUSINESS<span className="text-copper">OS</span>
            </span>
            <p className="font-sans text-xs text-secondary-text mt-2 max-w-xs leading-relaxed">
              We build autonomous, intelligent infrastructures that execute business scale.
            </p>
          </div>

          <div className="flex flex-wrap gap-8 text-xs font-mono uppercase tracking-widest text-secondary-text">
            <a href="#services" className="hover:text-primary-text transition-colors duration-300">
              Solutions
            </a>
            <a href="#work" className="hover:text-primary-text transition-colors duration-300">
              Work
            </a>
            <a href="#process" className="hover:text-primary-text transition-colors duration-300">
              Process
            </a>
            <a href="#contact" className="hover:text-primary-text transition-colors duration-300">
              Contact
            </a>
          </div>
        </div>

        {/* Bottom row */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-6">
          <p className="font-mono text-[10px] text-secondary-text uppercase tracking-widest text-center sm:text-left">
            © {currentYear} BusinessOS. All rights reserved.
          </p>

          <button
            onClick={handleScrollTop}
            className="flex items-center gap-2 border border-borders bg-surface/50 hover:bg-surface hover:border-copper/50 px-4 py-2 rounded font-mono text-[9px] uppercase tracking-widest text-secondary-text hover:text-copper transition-all duration-300 focus:outline-none cursor-pointer"
          >
            Back to top
            <ArrowUp className="w-3 h-3 text-secondary-text group-hover:text-copper" />
          </button>
        </div>

      </div>
    </footer>
  );
};
