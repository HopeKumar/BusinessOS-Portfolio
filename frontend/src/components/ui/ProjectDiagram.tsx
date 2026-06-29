"use client";

import React from "react";
import { motion } from "framer-motion";

interface Node {
  id: string;
  label: string;
  sub: string;
}

interface ProjectDiagramProps {
  projectId: string;
}

export const ProjectDiagram: React.FC<ProjectDiagramProps> = ({ projectId }) => {
  // Define flows depending on the project
  let nodes: Node[] = [];
  let color = "#E5A158"; // copper
  
  if (projectId === "businessos-core" || projectId === "0") {
    nodes = [
      { id: "1", label: "Client Ingestion", sub: "Emails/Forms" },
      { id: "2", label: "FastAPI Routing", sub: "Async Engine" },
      { id: "3", label: "n8n Processing", sub: "Agent workflows" },
      { id: "4", label: "PostgreSQL DB", sub: "Structured State" },
      { id: "5", label: "Operations Alert", sub: "Slack/CRM Dispatch" }
    ];
    color = "#E5A158"; // copper
  } else if (projectId === "facultypulse" || projectId === "1") {
    nodes = [
      { id: "1", label: "Scholar Search", sub: "Natural Query" },
      { id: "2", label: "Gemini Semantic", sub: "NLP Vectorizing" },
      { id: "3", label: "Neo4j Index", sub: "Citation Graph" },
      { id: "4", label: "Vector DB", sub: "Retrieval" },
      { id: "5", label: "Analytics Panel", sub: "Visual Map" }
    ];
    color = "#3B82F6"; // titanium blue
  } else {
    // hope-platform
    nodes = [
      { id: "1", label: "Inbound Stream", sub: "Patient Voice/Web" },
      { id: "2", label: "Twilio AI Agent", sub: "Speech-to-Text" },
      { id: "3", label: "FastAPI Val", sub: "Validation Logic" },
      { id: "4", label: "HIPAA Cloud", sub: "Secure AWS" },
      { id: "5", label: "Scheduler Webhook", sub: "Live Booking" }
    ];
    color = "#E5A158"; // copper
  }

  return (
    <div className="w-full bg-surface-secondary/40 border border-borders/60 rounded-xl p-6 sm:p-8 flex flex-col items-center justify-center relative overflow-hidden glass-panel select-none">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.01)_0%,transparent_80%)]" />
      
      <span className="font-mono text-[8px] uppercase tracking-widest text-secondary-text mb-6">
        Autonomous Pipeline Flowchart
      </span>

      {/* Responsive layout: flex row on desktop, flex col on mobile */}
      <div className="w-full flex flex-col md:flex-row items-center justify-between gap-6 md:gap-4 relative z-10 max-w-4xl">
        {nodes.map((node, index) => {
          const isLast = index === nodes.length - 1;
          
          return (
            <React.Fragment key={node.id}>
              {/* Node Card */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                whileHover={{ scale: 1.03, borderColor: color }}
                className="w-full md:w-36 flex flex-col items-center p-3 border border-borders bg-background rounded-lg text-center shadow-md relative animate-glow"
                style={{
                  boxShadow: `0 4px 20px -5px rgba(0,0,0,0.4)`
                }}
              >
                <div 
                  className="w-1.5 h-1.5 rounded-full absolute top-2 right-2 animate-pulse"
                  style={{ backgroundColor: color }}
                />
                
                <span className="font-heading text-xs font-bold text-primary-text block truncate w-full">
                  {node.label}
                </span>
                <span className="font-mono text-[8px] text-secondary-text mt-1 block truncate w-full">
                  {node.sub}
                </span>
              </motion.div>

              {/* Connecting arrow/line with moving gradient pulse */}
              {!isLast && (
                <div className="w-12 h-6 md:h-12 flex items-center justify-center relative flex-shrink-0 animate-fade-in">
                  {/* Desktop arrow line */}
                  <svg className="hidden md:block w-12 h-6 overflow-visible" fill="none">
                    <path
                      d="M 0 12 L 48 12"
                      stroke="#2A313C"
                      strokeWidth="2"
                    />
                    <motion.circle
                      cx="0"
                      cy="12"
                      r="3"
                      fill={color}
                      animate={{ cx: [0, 48] }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay: index * 0.3
                      }}
                    />
                    <polygon points="43,9 48,12 43,15" fill="#2A313C" />
                  </svg>

                  {/* Mobile vertical line */}
                  <svg className="md:hidden w-6 h-12 overflow-visible" fill="none">
                    <path
                      d="M 12 0 L 12 48"
                      stroke="#2A313C"
                      strokeWidth="2"
                    />
                    <motion.circle
                      cx="12"
                      cy="0"
                      r="3"
                      fill={color}
                      animate={{ cy: [0, 48] }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay: index * 0.3
                      }}
                    />
                    <polygon points="9,43 12,48 15,43" fill="#2A313C" />
                  </svg>
                </div>
              )}
            </React.Fragment>
          );
        })}
      </div>

      <div className="mt-6 flex items-center gap-1.5 font-mono text-[8px] text-secondary-text/60">
        <span className="w-1 h-1 rounded-full bg-emerald-500 animate-ping" />
        <span>Reactive flow stream: active</span>
      </div>
    </div>
  );
};
