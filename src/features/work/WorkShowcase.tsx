"use client";

import React, { useState, useEffect, useRef } from "react";
import dynamic from "next/dynamic";
import gsap from "gsap";
import type { WorkProject } from "@/data/work";
import { workProjects as defaultProjects } from "@/data/work";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { getLayout, type WorkLayoutMetrics } from "./layout";
import { WorkGridFallback } from "./WorkGridFallback";
import { ProjectModal } from "./ProjectModal";

// Client-only dynamic import of the Three.js WebGL canvas
const WorkCanvas = dynamic(() => import("./WorkCanvas"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full flex items-center justify-center bg-transparent">
      <div className="w-8 h-8 rounded-full border-2 border-white/20 border-t-white animate-spin" />
    </div>
  ),
});

export interface WorkShowcaseProps {
  projects?: WorkProject[];
}

export function WorkShowcase({ projects = defaultProjects }: WorkShowcaseProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [selectedProject, setSelectedProject] = useState<WorkProject | null>(null);
  const [webGLSupported, setWebGLSupported] = useState<boolean | null>(null);
  const prefersReducedMotion = usePrefersReducedMotion();

  const titleRef = useRef<HTMLHeadingElement>(null);
  const prevIndexRef = useRef(0);

  const totalProjects = projects.length;

  // 1. Detect WebGL support safely on client
  useEffect(() => {
    try {
      const canvas = document.createElement("canvas");
      const gl = canvas.getContext("webgl") || canvas.getContext("experimental-webgl");
      setWebGLSupported(!!gl);
    } catch {
      setWebGLSupported(false);
    }
  }, []);

  // Responsive layout metrics for tight vertical spacing matching the WebGL plane
  const [layout, setLayout] = useState<WorkLayoutMetrics | null>(null);
  useEffect(() => {
    const handleLayoutResize = () => {
      setLayout(getLayout(window.innerWidth, window.innerHeight));
    };
    handleLayoutResize();
    window.addEventListener("resize", handleLayoutResize);
    window.addEventListener("orientationchange", handleLayoutResize);
    return () => {
      window.removeEventListener("resize", handleLayoutResize);
      window.removeEventListener("orientationchange", handleLayoutResize);
    };
  }, []);

  const activeProject = projects[activeIndex] || projects[0];

  // 2. Auto-scale title to fit within 90% vw without wrapping on mobile
  const [titleScale, setTitleScale] = useState(1);
  useEffect(() => {
    const el = titleRef.current;
    if (!el || typeof window === "undefined") return;

    const measureAndFit = () => {
      if (window.innerWidth >= 768) {
        setTitleScale(1);
        return;
      }
      el.style.fontSize = "";
      const scrollW = el.scrollWidth;
      const maxAllowed = window.innerWidth * 0.90;
      if (scrollW > maxAllowed && maxAllowed > 0) {
        setTitleScale(maxAllowed / scrollW);
      } else {
        setTitleScale(1);
      }
    };

    measureAndFit();
    window.addEventListener("resize", measureAndFit);
    window.addEventListener("orientationchange", measureAndFit);
    return () => {
      window.removeEventListener("resize", measureAndFit);
      window.removeEventListener("orientationchange", measureAndFit);
    };
  }, [activeIndex, activeProject.title]);

  // 3. Letter-by-letter split animation with GSAP when active index changes
  useEffect(() => {
    if (!titleRef.current) return;
    if (prefersReducedMotion) return;

    const chars = titleRef.current.querySelectorAll<HTMLSpanElement>(".title-char");
    if (chars.length === 0) return;

    // Directional feel based on forward/backward slide movement
    const isForward = activeIndex >= prevIndexRef.current;
    prevIndexRef.current = activeIndex;

    gsap.killTweensOf(chars);
    gsap.fromTo(
      chars,
      {
        y: isForward ? "110%" : "-110%",
        opacity: 0,
      },
      {
        y: "0%",
        opacity: 1,
        duration: 0.65,
        ease: "power3.out",
        stagger: 0.02,
      }
    );
  }, [activeIndex, prefersReducedMotion]);

  // If WebGL is unsupported or user prefers reduced motion, render grid fallback
  if (webGLSupported === false) {
    return <WorkGridFallback projects={projects} />;
  }

  const counterText = `${String(activeIndex + 1).padStart(2, "0")}/${String(totalProjects).padStart(2, "0")}`;

  return (
    <div className="relative w-full h-[100svh] min-h-[500px] overflow-hidden flex flex-col justify-between select-none bg-[#09090b]">
      {/* =========================================
          Center: 3D Curved WebGL Canvas (Reels Momentum + Magnetic Snap)
          ========================================= */}
      <div className="absolute inset-0 z-20 w-full h-full pointer-events-auto">
        <WorkCanvas
          projects={projects}
          activeIndex={activeIndex}
          onActiveIndexChange={setActiveIndex}
          onProjectClick={(proj) => {
            setSelectedProject(proj);
          }}
          prefersReducedMotion={prefersReducedMotion}
        />
      </div>

      {/* =========================================
          UI Overlay: Big Title (Split Animation), Plane Spacer & Counter
          Color: #EDE8DC (Cream Grotesk)
          Grouped with WebGL plane so gaps remain tight & proportional regardless of aspect ratio
          ========================================= */}
      <div className="relative z-30 w-full h-full pointer-events-none flex flex-col items-center justify-center px-4">
        {/* Top Header: Eyebrow, Big Project Title, and Category Subtitle */}
        <div className="flex flex-col items-center text-center pointer-events-none select-none px-4 mb-3 sm:mb-5">
          {/* Eyebrow Label (>= 11px per mobile specification) */}
          <span className="text-[11px] sm:text-xs font-mono tracking-widest text-zinc-400 uppercase mb-1 sm:mb-1.5 font-medium">
            01 / SELECTED WORK
          </span>

          {/* Big Project Title: Single-line, Cream Color #EDE8DC, auto-scaled to never overflow or wrap */}
          <div className="overflow-hidden py-1 max-w-[92vw] flex justify-center">
            <h2
              ref={titleRef}
              key={activeProject.id}
              className="text-[min(13vw,64px)] sm:text-6xl md:text-7xl lg:text-8xl font-normal tracking-tight leading-none uppercase"
              style={{
                color: "#EDE8DC",
                whiteSpace: "nowrap",
                fontSize:
                  titleScale < 1
                    ? `calc(min(13vw, 64px) * ${titleScale.toFixed(3)})`
                    : undefined,
              }}
            >
              {activeProject.title.split("").map((char, index) => (
                <span
                  key={`${activeProject.id}-${index}`}
                  className="title-char inline-block"
                  style={{ willChange: "transform, opacity" }}
                >
                  {char === " " ? "\u00A0" : char}
                </span>
              ))}
            </h2>
          </div>

          {/* Category Subtitle (>= 11px per mobile specification) */}
          <div className="text-[11px] sm:text-sm font-mono tracking-widest text-zinc-400 uppercase mt-1 sm:mt-1.5 font-medium">
            {activeProject.category}
          </div>
        </div>

        {/* Dynamic spacer matching the exact rendered WebGL plane height */}
        <div
          className="w-full pointer-events-none shrink-0"
          style={{ height: `${layout?.planeH ?? 260}px` }}
          aria-hidden="true"
        />

        {/* Bottom: Dynamic Counter placed close to the bottom of the plane */}
        <div className="flex flex-col items-center pointer-events-none px-4 mt-3 sm:mt-5">
          <div className="text-xs sm:text-sm font-mono tracking-widest text-zinc-400 font-medium select-none">
            {counterText}
          </div>
        </div>
      </div>

      {/* =========================================
          Project Details Modal (Opened on Active Slide Click)
          ========================================= */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

      {/* =========================================
          Accessible hidden list for screen readers and SEO
          ========================================= */}
      <div className="sr-only">
        <h3>All Projects</h3>
        <ul>
          {projects.map((proj) => (
            <li key={proj.id}>
              <h4>{proj.title}</h4>
              <p>{proj.description}</p>
              <p>Category: {proj.category}</p>
              {proj.liveUrl && <a href={proj.liveUrl}>Visit {proj.title}</a>}
              {proj.githubUrl && proj.githubUrl !== "private" && (
                <a href={proj.githubUrl}>Source code for {proj.title}</a>
              )}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default WorkShowcase;
