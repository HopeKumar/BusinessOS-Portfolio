"use client";

import React from "react";
import { AmbientBackground } from "@/components/ui/AmbientBackground";
import { Navbar } from "@/components/Navbar";
import { HeroPlaceholder } from "@/components/sections/HeroPlaceholder";
import { TrustedTech } from "@/components/sections/TrustedTech";
import { Philosophy } from "@/components/sections/Philosophy";
import { Services } from "@/components/sections/Services";
import { Industries } from "@/components/sections/Industries";
import { FeaturedProjects } from "@/components/sections/FeaturedProjects";
import { Process } from "@/components/sections/Process";
import { About } from "@/components/sections/About";
import { TechStack } from "@/components/sections/TechStack";
import { Testimonials } from "@/components/sections/Testimonials";
import { Pricing } from "@/components/sections/Pricing";
import { FAQ } from "@/components/sections/FAQ";
import { Contact } from "@/components/sections/Contact";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-background text-primary-text selection:bg-titanium-blue/20 selection:text-white relative z-10">
      
      {/* Dynamic volumetric lighting, film grain noise and ambient moving grids */}
      <AmbientBackground />

      {/* Floating navigation header */}
      <Navbar />

      <main className="flex-1 relative z-10">
        {/* Hero Section Placeholder (Richard Mille style bezels + volumetric spot lights) */}
        <HeroPlaceholder />

        {/* Apple-style draggable Technology Marquee */}
        <TrustedTech />

        {/* Operations Philosophy (Interactive Pipeline) */}
        <Philosophy />

        {/* Outcomes-driven Services (Cards + Exploded architecture diagram) */}
        <Services />

        {/* Targeted Industries */}
        <Industries />

        {/* Featured Case Studies (Interactive tabs + Metrics charts) */}
        <FeaturedProjects />

        {/* Timeline Process */}
        <Process />

        {/* About & Timeline Section */}
        <About />

        {/* Interactive Tech Topology */}
        <TechStack />

        {/* Testimonials */}
        <Testimonials />

        {/* Pricing tiers */}
        <Pricing />

        {/* Accordion FAQ */}
        <FAQ />

        {/* Lead submission form */}
        <Contact />
      </main>

      {/* Elegant minimal footer */}
      <Footer />
    </div>
  );
}
