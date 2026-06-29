"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Send, Terminal, Mail, Briefcase, Code, FileText } from "lucide-react";
import { Button } from "../ui/Button";
import { Card } from "../ui/Card";
import { submitContact } from "@/lib/api";

export const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    budget: "$8,500/mo (Growth)",
    details: "",
  });

  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setErrorMsg("");
    try {
      await submitContact(formData);
      setSubmitted(true);
      setFormData({ name: "", email: "", budget: "$8,500/mo (Growth)", details: "" });
      setTimeout(() => setSubmitted(false), 3000);
    } catch (err: any) {
      setErrorMsg(err.message || "Failed to submit request. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const budgets = ["$4,500/mo (Starter)", "$8,500/mo (Growth)", "Custom Enterprise"];

  const socialLinks = [
    {
      label: "Email",
      value: "engineering@businessos.ai",
      href: "mailto:engineering@businessos.ai",
      icon: <Mail className="w-4 h-4 text-copper" />,
    },
    {
      label: "LinkedIn",
      value: "linkedin.com/in/businessos",
      href: "https://linkedin.com",
      icon: <Briefcase className="w-4 h-4 text-titanium-blue" />,
    },
    {
      label: "GitHub",
      value: "github.com/businessos",
      href: "https://github.com",
      icon: <Code className="w-4 h-4 text-primary-text" />,
    },
    {
      label: "Resume",
      value: "Download PDF",
      href: "#",
      icon: <FileText className="w-4 h-4 text-copper" />,
    },
  ];

  return (
    <section id="contact" className="py-24 sm:py-32 border-b border-borders bg-surface/10 relative overflow-hidden">
      <div className="absolute top-1/2 right-1/4 w-80 h-80 bg-copper/5 rounded-full filter blur-[80px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          
          {/* Invitation Copy & Social Links */}
          <div className="lg:col-span-5 space-y-8">
            <div className="inline-flex items-center gap-2 border border-borders bg-surface/50 rounded-full px-4 py-1.5 glass-panel">
              <span className="w-2 h-2 rounded-full bg-copper" />
              <span className="font-mono text-[9px] uppercase tracking-widest text-secondary-text">
                Collaboration Request
              </span>
            </div>

            <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight text-primary-text">
              Let's build something
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-text via-secondary-text to-copper">
                exceptional.
              </span>
            </h2>

            <p className="font-sans text-secondary-text text-sm sm:text-base leading-relaxed">
              If you value high-velocity execution, technical transparency, and clear target milestones, let's schedule an initial call to discuss your project.
            </p>

            {/* Social channels and documents */}
            <div className="space-y-4 pt-6 border-t border-borders/20 max-w-sm">
              {socialLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-3 border border-borders/60 bg-background/40 rounded-lg hover:border-copper/40 transition-colors duration-300 group"
                >
                  <div className="flex items-center gap-3">
                    {link.icon}
                    <span className="font-mono text-xs text-secondary-text group-hover:text-primary-text transition-colors duration-300">
                      {link.label}
                    </span>
                  </div>
                  <span className="font-mono text-[10px] text-secondary-text/80 group-hover:text-copper transition-colors duration-300">
                    {link.value}
                  </span>
                </a>
              ))}
            </div>
          </div>

          {/* Form Side */}
          <div className="lg:col-span-7">
            <Card glowColor="copper" className="p-8 sm:p-10">
              <form onSubmit={handleSubmit} className="space-y-6">
                
                {/* Name */}
                <div className="space-y-2">
                  <label htmlFor="contact-name" className="font-mono text-[9px] uppercase tracking-wider text-secondary-text block">
                    Full Name / Corporate Representative
                  </label>
                  <input
                    type="text"
                    id="contact-name"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full bg-background border border-borders rounded px-4 py-3 text-sm text-primary-text focus:outline-none focus:border-copper transition-colors duration-300 font-sans"
                    placeholder="Enter your name"
                  />
                </div>

                {/* Email */}
                <div className="space-y-2">
                  <label htmlFor="contact-email" className="font-mono text-[9px] uppercase tracking-wider text-secondary-text block">
                    Corporate Email Address
                  </label>
                  <input
                    type="email"
                    id="contact-email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full bg-background border border-borders rounded px-4 py-3 text-sm text-primary-text focus:outline-none focus:border-copper transition-colors duration-300 font-sans"
                    placeholder="name@company.com"
                  />
                </div>

                {/* Budget selector */}
                <div className="space-y-2">
                  <label className="font-mono text-[9px] uppercase tracking-wider text-secondary-text block mb-3">
                    Project Target Scale (Budget)
                  </label>
                  <div className="flex flex-wrap gap-3">
                    {budgets.map((b) => (
                      <button
                        key={b}
                        type="button"
                        onClick={() => setFormData({ ...formData, budget: b })}
                        className={`font-mono text-[10px] px-4 py-2 border rounded transition-all duration-300 focus:outline-none cursor-pointer ${
                          formData.budget === b
                            ? "bg-copper/10 border-copper text-copper"
                            : "bg-background border-borders text-secondary-text hover:border-borders/80 hover:text-primary-text"
                        }`}
                      >
                        {b}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Project details */}
                <div className="space-y-2">
                  <label htmlFor="contact-details" className="font-mono text-[9px] uppercase tracking-wider text-secondary-text block">
                    Describe your primary operational bottlenecks
                  </label>
                  <textarea
                    id="contact-details"
                    required
                    rows={4}
                    value={formData.details}
                    onChange={(e) => setFormData({ ...formData, details: e.target.value })}
                    className="w-full bg-background border border-borders rounded px-4 py-3 text-sm text-primary-text focus:outline-none focus:border-copper transition-colors duration-300 font-sans resize-none"
                    placeholder="Detail the operations, databases, or reception tasks you want to automate..."
                  />
                </div>

                {/* Status Messages */}
                {errorMsg && (
                  <div className="font-mono text-xs text-rose-500 bg-rose-500/10 border border-rose-500/20 rounded p-3">
                    {errorMsg}
                  </div>
                )}

                {/* Submit button */}
                <div className="pt-4 flex items-center justify-between gap-4 flex-wrap">
                  <div className="flex items-center gap-2 text-secondary-text/80">
                    <Terminal className="w-3.5 h-3.5 text-copper" />
                    <span className="font-mono text-[9px] uppercase tracking-wider">
                      {submitting ? "Console: Transmitting payload..." : "Console: Ready to dispatch"}
                    </span>
                  </div>

                  <Button type="submit" variant="primary" size="md" className="min-w-[140px]" disabled={submitting}>
                    {submitted ? "Transmission Sent" : submitting ? "Sending..." : "Submit Strategy Request"}
                    <Send className="w-3.5 h-3.5 ml-1.5" />
                  </Button>
                </div>

              </form>
            </Card>
          </div>

        </div>
      </div>
    </section>
  );
};
