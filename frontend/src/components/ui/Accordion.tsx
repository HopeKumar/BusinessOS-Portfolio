"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";
import { twMerge } from "tailwind-merge";

interface AccordionItem {
  question: string;
  answer: string;
}

interface AccordionProps {
  items: AccordionItem[];
  className?: string;
}

export const Accordion = ({ items, className }: AccordionProps) => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleItem = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className={twMerge("space-y-4 max-w-3xl mx-auto w-full", className)}>
      {items.map((item, index) => {
        const isOpen = openIndex === index;
        return (
          <div
            key={index}
            className="border border-borders rounded-lg bg-surface overflow-hidden transition-all duration-300 hover:border-borders/80"
          >
            <button
              onClick={() => toggleItem(index)}
              className="flex justify-between items-center w-full px-6 py-5 text-left font-heading text-base font-medium text-primary-text hover:text-copper transition-colors duration-300 focus:outline-none"
            >
              <span>{item.question}</span>
              <span className="text-secondary-text ml-4 flex-shrink-0">
                {isOpen ? (
                  <Minus className="w-4 h-4 text-copper" />
                ) : (
                  <Plus className="w-4 h-4 text-primary-text" />
                )}
              </span>
            </button>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                >
                  <div className="px-6 pb-6 text-sm text-secondary-text leading-relaxed border-t border-borders/50 pt-4 font-sans">
                    {item.answer}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
};
