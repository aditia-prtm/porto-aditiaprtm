"use client";

import React from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import Navbar from "./Navbar";

// Dynamically import WebGL background with ssr: false to avoid hydration mismatch
const HeroBackground = dynamic(() => import("./HeroBackground"), {
  ssr: false,
  loading: () => (
    <div
      className="fixed inset-0 -z-10 bg-[#09090b]"
      aria-hidden="true"
    />
  ),
});

interface HeroProps {
  heading?: string;
  bio?: string;
  name?: string;
}

export default function Hero({
  heading = "I build products that feel effortless.",
  bio = "I'm Aditia Pratama, an engineer crafting high-performance digital experiences and thoughtful web interfaces at the intersection of design, motion, and code.",
}: HeroProps) {
  return (
    <section
      aria-label="Hero Section"
      className="relative min-h-[100dvh] w-full max-w-[100vw] flex flex-col justify-between overflow-x-hidden text-white select-none px-5 sm:px-12 md:px-16 lg:px-20 py-6 sm:py-10 bg-transparent box-border"
    >
      {/* Background WebGL / Fallback Canvas */}
      <HeroBackground />

      {/* Top Navbar */}
      <Navbar />

      {/* Main Content Area */}
      <div className="relative z-10 my-auto pt-20 sm:pt-28 pb-8 sm:pb-16 w-full max-w-3xl flex flex-col justify-center">
        {/* Hero Heading with Stagger 2 */}
        <h1
          className="hero-fade-in text-[clamp(2rem,5.5vw,5.25rem)] font-medium leading-[1.06] tracking-[-0.035em] text-white break-words"
          style={{ animationDelay: "300ms" }}
        >
          <span className="block">{heading}</span>
        </h1>

        {/* Short Bio Paragraph with Stagger 3 */}
        <p
          className="hero-fade-in mt-4 sm:mt-7 max-w-[520px] text-sm sm:text-base md:text-lg text-zinc-400 font-light leading-relaxed break-words"
          style={{ animationDelay: "450ms" }}
        >
          {bio}
        </p>

        {/* Action Buttons with Stagger 4 */}
        <div
          className="hero-fade-in mt-7 sm:mt-10 flex flex-col sm:flex-row items-start sm:items-center gap-3 sm:gap-4 w-full"
          style={{ animationDelay: "600ms" }}
        >
          {/* Primary Pill Button: Solid White */}
          <Link
            href="#work"
            className="group relative inline-flex items-center justify-center gap-2.5 px-6 py-3 sm:py-3.5 rounded-full bg-white text-zinc-950 font-medium text-sm sm:text-base transition-all duration-300 hover:bg-zinc-200 hover:shadow-[0_0_30px_rgba(255,255,255,0.25)] hover:-translate-y-0.5 active:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black"
          >
            <span>View my work</span>
            <span
              className="inline-block transition-transform duration-300 group-hover:translate-x-1"
              aria-hidden="true"
            >
              &rarr;
            </span>
          </Link>

          {/* Secondary Pill Button: Dark Glass / Outline */}
          <Link
            href="#contact"
            className="group relative inline-flex items-center justify-center gap-2.5 px-6 py-3 sm:py-3.5 rounded-full bg-white/[0.06] backdrop-blur-md border border-white/15 text-white font-medium text-sm sm:text-base transition-all duration-300 hover:bg-white/[0.12] hover:border-white/30 hover:-translate-y-0.5 active:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black"
          >
            <span>Get in touch</span>
            <span
              className="inline-block transition-transform duration-300 group-hover:translate-x-1"
              aria-hidden="true"
            >
              &rarr;
            </span>
          </Link>
        </div>
      </div>

      {/* Editorial Corner Details (as shown in reference) */}
      <footer className="relative z-10 w-full flex items-center justify-between pt-4 sm:pt-6 pointer-events-none select-none">
        {/* Bottom-left: short minimal dash */}
        <div
          className="w-8 h-[2px] bg-white/70 tracking-widest"
          aria-hidden="true"
        />

        {/* Bottom-right: minimal monogram letter */}
        <div
          className="text-2xl sm:text-3xl font-semibold tracking-tighter text-white/80 select-none pr-1"
          aria-hidden="true"
        >
          P
        </div>
      </footer>
    </section>
  );
}
