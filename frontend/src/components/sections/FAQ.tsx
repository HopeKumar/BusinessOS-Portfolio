"use client";

import React from "react";
import { Accordion } from "../ui/Accordion";

export const FAQ = () => {
  const faqs = [
    {
      question: "Are you a design agency or a software engineering firm?",
      answer: "We are both, integrated. While our interfaces are crafted with the aesthetic rigor of world-class design houses, we build our backends with the precision and robustness of enterprise software engineers. We build production systems, databases, and AI models—not just static visuals.",
    },
    {
      question: "How secure is the custom AI infrastructure?",
      answer: "Security is built into our core protocols. All custom database integrations are fully isolated, sandboxed, and run on highly secured networks (AWS/Cloudflare). We support self-hosted pipelines for enterprise clients who require local LLM deployment and direct data compliance rules.",
    },
    {
      question: "Who owns the intellectual property of the custom software?",
      answer: "You do. Once deployment is complete and project milestones are finalized, all repositories, compiled code, configuration scripts, and documentation are fully transferred to your team with no residual licensing fees.",
    },
    {
      question: "How long does a standard business engineering project take?",
      answer: "Our standard roadmap runs between 8 to 12 weeks. This includes initial operations discovery, UI layout prototyping, backend construction, E2E validation, and direct deployment to your live infrastructure.",
    },
    {
      question: "Can we integrate BusinessOS features with our existing CRM/ERP?",
      answer: "Yes. We build custom API sync adapters and middleware connectors for Salesforce, HubSpot, SAP, and legacy databases. We ensure data flows seamlessly without breaking existing team workflows.",
    },
  ];

  return (
    <section className="py-24 sm:py-32 border-b border-borders bg-background relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header Block */}
        <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
          <div className="inline-flex items-center gap-2 border border-borders bg-surface/50 rounded-full px-4 py-1.5 mx-auto">
            <span className="w-2 h-2 rounded-full bg-copper" />
            <span className="font-mono text-xs uppercase tracking-widest text-secondary-text">
              Frequently Asked Questions
            </span>
          </div>

          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-primary-text">
            System Operations FAQ
          </h2>
          
          <p className="font-sans text-secondary-text text-base sm:text-lg">
            Answers regarding integration protocols, security, and project timelines.
          </p>
        </div>

        {/* Accordion Component */}
        <Accordion items={faqs} />
        
      </div>
    </section>
  );
};
