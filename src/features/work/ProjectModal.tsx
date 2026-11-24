"use client";

import React, { useEffect, useCallback } from "react";
import Image from "next/image";
import { FiX, FiArrowUpRight, FiGithub, FiLock } from "react-icons/fi";
import type { Project } from "@/types";

export interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  // Handle ESC key to close
  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    },
    [onClose]
  );

  useEffect(() => {
    if (!project) return;

    // Lock body scroll while modal is open
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [project, handleKeyDown]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/85 backdrop-blur-md transition-opacity animate-in fade-in duration-200"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative w-full max-w-2xl bg-zinc-950 border border-white/15 rounded-2xl sm:rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh] animate-in zoom-in-95 duration-200">
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close project details"
          className="absolute top-3 right-3 sm:top-4 sm:right-4 z-20 p-2 rounded-full bg-black/60 hover:bg-black/90 text-zinc-300 hover:text-white backdrop-blur-md border border-white/15 transition-all active:scale-95 cursor-pointer"
        >
          <FiX className="w-5 h-5" />
        </button>

        {/* Scrollable Container */}
        <div className="overflow-y-auto overscroll-contain">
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
            <div className="flex flex-wrap items-center gap-3 pt-3 border-t border-white/10">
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
    </div>
  );
}

export default ProjectModal;
