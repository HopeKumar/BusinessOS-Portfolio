"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { Button } from "./ui/Button";

export const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Solutions", href: "#services" },
    { name: "Work", href: "#work" },
    { name: "Process", href: "#process" },
    { name: "Tech Stack", href: "#tech-stack" },
    { name: "About", href: "#philosophy" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <>
      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled
            ? "py-3 px-4 sm:px-6 lg:px-8"
            : "py-6 px-4 sm:px-6 lg:px-8"
        }`}
      >
        <div
          className={`max-w-7xl mx-auto flex items-center justify-between transition-all duration-500 rounded-full border px-6 py-2.5 ${
            isScrolled
              ? "bg-background/70 backdrop-blur-md border-borders/80 shadow-lg shadow-black/30"
              : "bg-surface/30 backdrop-blur-sm border-borders/40"
          }`}
        >
          {/* Logo / Brand Name */}
          <a href="#" className="flex items-center gap-2 group focus:outline-none">
            <span className="font-heading font-bold text-sm sm:text-base tracking-widest text-primary-text flex items-center gap-1.5">
              BUSINESS<span className="text-copper group-hover:text-titanium-blue transition-colors duration-300">OS</span>
            </span>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="font-sans text-[10px] uppercase tracking-widest text-secondary-text hover:text-primary-text transition-colors duration-300 focus:outline-none relative py-1"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Call to Action Button */}
          <div className="hidden md:flex items-center gap-4">
            <a href="#contact">
              <Button variant="primary" size="sm">
                Book Strategy Call
                <ArrowUpRight className="w-3 h-3 text-primary-text" />
              </Button>
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden text-primary-text focus:outline-none cursor-pointer"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </motion.header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 bg-background/95 backdrop-blur-lg flex flex-col justify-center items-center md:hidden px-6"
          >
            <nav className="flex flex-col items-center gap-6 mb-8">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="font-heading text-base font-semibold text-secondary-text hover:text-primary-text transition-colors duration-300"
                >
                  {link.name}
                </a>
              ))}
            </nav>
            <a href="#contact" onClick={() => setMobileMenuOpen(false)}>
              <Button variant="primary" size="md">
                Book Strategy Call
                <ArrowUpRight className="w-4 h-4 text-primary-text" />
              </Button>
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
