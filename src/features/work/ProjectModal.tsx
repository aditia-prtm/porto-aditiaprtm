"use client";

import React, { useEffect, useState, useCallback } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { useLenis } from "lenis/react";
import { FiX, FiArrowUpRight, FiGithub, FiLock } from "react-icons/fi";
import { STUDIO_EASE } from "@/components/ui/Motion";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import type { Project } from "@/types";

export interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const [mounted, setMounted] = useState(false);
  const lenis = useLenis();
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    setMounted(true);
  }, []);

  // Handle ESC key to close
  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    },
    [onClose]
  );

  // Lock background scroll (both native and Lenis) while modal is open
  useEffect(() => {
    if (!project) return;

    // 1. Stop Lenis virtual smooth scrolling
    lenis?.stop();

    // 2. Lock body and html scroll
    const originalBodyOverflow = document.body.style.overflow;
    const originalHtmlOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      lenis?.start();
      document.body.style.overflow = originalBodyOverflow;
      document.documentElement.style.overflow = originalHtmlOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [project, lenis, handleKeyDown]);

  if (!mounted) return null;

  const modalContent = (
    <AnimatePresence>
      {project && (
        <motion.div
          key={project.id}
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          data-lenis-prevent
          initial={prefersReducedMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={prefersReducedMotion ? undefined : { opacity: 0 }}
          transition={{ duration: 0.3, ease: STUDIO_EASE }}
          className="fixed inset-0 z-[9999] w-screen h-[100dvh] flex items-center justify-center p-3 sm:p-6 bg-black/90 backdrop-blur-xl pointer-events-auto"
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              e.stopPropagation();
              onClose();
            }
          }}
          onTouchMove={(e) => {
            if (e.target === e.currentTarget) {
              e.preventDefault();
            }
          }}
        >
          <motion.div
            initial={
              prefersReducedMotion
                ? false
                : { opacity: 0, y: 24, scale: 0.96, clipPath: "inset(4% 0% 4% 0% round 24px)" }
            }
            animate={{
              opacity: 1,
              y: 0,
              scale: 1,
              clipPath: "inset(0% 0% 0% 0% round 24px)",
            }}
            exit={
              prefersReducedMotion
                ? undefined
                : { opacity: 0, y: 16, scale: 0.97 }
            }
            transition={{ duration: 0.45, ease: STUDIO_EASE }}
            className="relative w-full max-w-2xl bg-zinc-950 border border-white/15 rounded-2xl sm:rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[90dvh] pointer-events-auto"
            onClick={(e) => e.stopPropagation()}
          >
        {/* Prominent High-Contrast Close Button */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onClose();
          }}
          onPointerDown={(e) => e.stopPropagation()}
          aria-label="Close project modal"
          className="absolute top-3.5 right-3.5 sm:top-4 sm:right-4 z-30 w-10 h-10 sm:w-11 sm:h-11 flex items-center justify-center rounded-full bg-zinc-900/90 text-white border border-white/25 hover:bg-white hover:text-zinc-950 transition-all shadow-xl active:scale-90 cursor-pointer pointer-events-auto"
        >
          <FiX className="w-5 h-5 sm:w-6 sm:h-6" />
        </button>

        {/* Scrollable Container with data-lenis-prevent so modal scrolls freely */}
        <div
          data-lenis-prevent
          className="overflow-y-auto overscroll-contain max-h-[90dvh]"
          style={{ touchAction: "pan-y", WebkitOverflowScrolling: "touch" }}
        >
          {/* Image Thumbnail */}
          {project.image && (
            <div className="relative w-full aspect-[16/10] bg-zinc-900 border-b border-white/10 overflow-hidden">
              <Image
                src={project.image}
                alt={project.title}
                fill
                sizes="(max-width: 768px) 100vw, 680px"
                className="object-cover object-top"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-transparent opacity-80" />
            </div>
          )}

          {/* Modal Content */}
          <div className="p-5 sm:p-7 space-y-5">
            {/* Metadata Header */}
            <div>
              <div className="flex items-center gap-2 mb-1.5">
                <span className="text-[11px] font-mono tracking-widest text-zinc-400 uppercase px-2 py-0.5 rounded bg-white/5 border border-white/10">
                  {project.category}
                </span>
                {project.year && (
                  <span className="text-[11px] font-mono text-zinc-500">
                    {project.year}
                  </span>
                )}
              </div>
              <h3
                id="project-modal-title"
                className="text-2xl sm:text-3xl font-bold text-white tracking-tight"
              >
                {project.title}
              </h3>
            </div>

            {/* Description */}
            <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
              {project.description}
            </p>

            {/* Tech Stack Chips */}
            {project.tags && project.tags.length > 0 && (
              <div className="space-y-2">
                <span className="text-xs font-mono uppercase tracking-wider text-zinc-500">
                  Tech Stack
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs font-mono px-2.5 py-1 rounded-md bg-white/5 border border-white/10 text-zinc-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-white/10">
              <div className="flex flex-wrap items-center gap-3">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-zinc-950 text-xs sm:text-sm font-semibold hover:bg-zinc-200 transition-all shadow-[0_0_20px_rgba(255,255,255,0.2)] active:scale-95"
                  >
                    <span>Live Demo</span>
                    <FiArrowUpRight className="w-4 h-4" />
                  </a>
                )}

                {project.githubUrl && (
                  project.githubUrl === "private" ? (
                    <span className="inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-mono text-zinc-500 border border-white/10 rounded-full">
                      <FiLock className="w-4 h-4" />
                      <span>Private Repository</span>
                    </span>
                  ) : (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-mono text-zinc-300 hover:text-white border border-white/15 hover:border-white/30 rounded-full transition-colors active:scale-95"
                    >
                      <FiGithub className="w-4 h-4" />
                      <span>View Source</span>
                    </a>
                  )
                )}
              </div>
            </div>
          </div>
        </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );

  return createPortal(modalContent, document.body);
}

export default ProjectModal;
