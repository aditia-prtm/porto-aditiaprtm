"use client";

import React, { useState, useMemo, useEffect, useCallback } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useSpring,
} from "framer-motion";
import { useLenis } from "lenis/react";
import { FiArrowUpRight, FiX } from "react-icons/fi";
import type { Achievement } from "@/types";
import { Container } from "@/components/ui/Container";
import {
  FadeUp,
  HairlineDivider,
  STUDIO_EASE,
} from "@/components/ui/Motion";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

export interface AchievementsListProps {
  items: Achievement[];
}

type FilterType = "all" | "honor" | "certification";

export function AchievementsList({ items }: AchievementsListProps) {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [selectedItem, setSelectedItem] = useState<Achievement | null>(null);
  const [filter, setFilter] = useState<FilterType>("all");
  const [mounted, setMounted] = useState(false);
  const prefersReducedMotion = usePrefersReducedMotion();
  const lenis = useLenis();

  useEffect(() => {
    setMounted(true);
  }, []);

  const closeModal = useCallback(() => {
    setSelectedItem(null);
  }, []);

  // Lock scroll and handle ESC when certificate modal is open
  useEffect(() => {
    if (!selectedItem) return;

    lenis?.stop();
    const prevBodyOverflow = document.body.style.overflow;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeModal();
    };
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      lenis?.start();
      document.body.style.overflow = prevBodyOverflow;
      document.documentElement.style.overflow = prevHtmlOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedItem, lenis, closeModal]);

  // Floating image preview tracking (desktop hover)
  const cursorX = useMotionValue(-300);
  const cursorY = useMotionValue(-300);
  const springX = useSpring(cursorX, { stiffness: 260, damping: 28, mass: 0.4 });
  const springY = useSpring(cursorY, { stiffness: 260, damping: 28, mass: 0.4 });

  const hasHonors = useMemo(
    () => items.some((i) => !i.category || i.category === "honor"),
    [items]
  );
  const hasCertifications = useMemo(
    () => items.some((i) => i.category === "certification"),
    [items]
  );
  const showFilters = hasHonors && hasCertifications;

  const filteredItems = useMemo(() => {
    if (filter === "all") return items;
    return items.filter((item) => (item.category ?? "honor") === filter);
  }, [items, filter]);

  const activePreviewImage =
    hoveredIdx !== null ? filteredItems[hoveredIdx]?.image : undefined;

  if (!items || items.length === 0) return null;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    cursorX.set(e.clientX + 24);
    cursorY.set(e.clientY - 90);
  };

  return (
    <div
      className="relative w-full bg-[#09090b] pt-4 sm:pt-8 pb-20 sm:pb-28"
      onMouseMove={handleMouseMove}
    >
      <Container size="xl">
        {/* Compact Sub-block Header (seamless continuation of Experience) */}
        <FadeUp
          delay={0.05}
          className="flex flex-wrap items-center justify-between gap-4 mb-6 sm:mb-8"
        >
          <span className="text-xs font-medium tracking-widest text-zinc-400 uppercase">
            Honors &amp; Certifications
          </span>

          <div className="flex items-center gap-6">
            {showFilters && (
              <div
                role="tablist"
                aria-label="Filter honors and certifications"
                className="flex items-center gap-4 text-xs tracking-wider uppercase"
              >
                {(
                  [
                    { key: "all", label: "All" },
                    { key: "honor", label: "Honors" },
                    { key: "certification", label: "Certifications" },
                  ] as const
                ).map((tab) => {
                  const active = filter === tab.key;
                  return (
                    <button
                      key={tab.key}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => {
                        setFilter(tab.key);
                        setHoveredIdx(null);
                      }}
                      className={`cursor-pointer transition-colors duration-200 pb-0.5 ${
                        active
                          ? "text-white border-b border-white"
                          : "text-zinc-500 hover:text-zinc-300"
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>
            )}

            <span className="text-xs font-mono tracking-widest text-zinc-500 uppercase tabular-nums">
              {String(filteredItems.length).padStart(2, "0")} Records
            </span>
          </div>
        </FadeUp>

        {/* Interactive Editorial Ledger */}
        <div
          className="relative"
          onMouseLeave={() => setHoveredIdx(null)}
        >
          {filteredItems.map((item, idx) => {
            const isDimmed = hoveredIdx !== null && hoveredIdx !== idx;
            const isHovered = hoveredIdx === idx;
            const isInteractive = Boolean(item.image || item.url);

            const rowContent = (
              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{
                  duration: 0.65,
                  delay: Math.min(idx * 0.05, 0.3),
                  ease: STUDIO_EASE,
                }}
                onMouseEnter={() => setHoveredIdx(idx)}
                className={`group relative grid grid-cols-1 md:grid-cols-12 items-baseline gap-2 md:gap-6 py-5 sm:py-6 px-2 sm:px-3 -mx-2 sm:-mx-3 rounded-lg transition-all duration-300 ${
                  isDimmed ? "opacity-40" : "opacity-100"
                } ${isHovered ? "bg-white/[0.025]" : ""} ${
                  isInteractive ? "cursor-pointer" : ""
                }`}
              >
                {/* Col 1: Year */}
                <div className="md:col-span-2 flex items-center gap-3">
                  <span className="text-xs font-mono text-zinc-500 tabular-nums">
                    {item.year}
                  </span>
                  <span className="md:hidden text-[11px] tracking-wider uppercase text-zinc-500">
                    {item.level}
                  </span>
                </div>

                {/* Col 2: Title + Level */}
                <div
                  className={`md:col-span-6 transition-transform duration-300 ease-out ${
                    isHovered && !prefersReducedMotion ? "md:translate-x-2" : ""
                  }`}
                >
                  <div className="text-base sm:text-lg font-medium text-white tracking-tight leading-snug">
                    {item.title}
                  </div>
                  <div className="hidden md:block text-xs tracking-wider uppercase text-zinc-500 mt-1">
                    {item.level}
                  </div>
                </div>

                {/* Col 3: Issuer & View Arrow */}
                <div className="md:col-span-4 flex items-center justify-between md:justify-end gap-3 mt-1 md:mt-0">
                  <span className="text-sm text-zinc-400 group-hover:text-zinc-200 transition-colors">
                    {item.issuer}
                  </span>
                  {isInteractive && (
                    <FiArrowUpRight
                      className="w-4 h-4 text-zinc-500 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0"
                      aria-hidden="true"
                    />
                  )}
                </div>
              </motion.div>
            );

            return (
              <div key={`${item.year}-${item.title}-${idx}`} className="relative">
                <HairlineDivider delay={Math.min(idx * 0.04, 0.25)} />
                {item.image ? (
                  <button
                    type="button"
                    onClick={() => setSelectedItem(item)}
                    data-cursor-text="VIEW"
                    aria-label={`View certificate for ${item.title}`}
                    className="w-full text-left block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 rounded-lg"
                  >
                    {rowContent}
                  </button>
                ) : item.url ? (
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cursor-text="VIEW"
                    className="block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 rounded-lg"
                  >
                    {rowContent}
                  </a>
                ) : (
                  rowContent
                )}
              </div>
            );
          })}
          <HairlineDivider />
        </div>
      </Container>

      {/* Floating Certificate Preview on Hover (Desktop only, when item has `image`) */}
      <AnimatePresence>
        {activePreviewImage && !selectedItem && !prefersReducedMotion && (
          <motion.div
            key={activePreviewImage}
            aria-hidden="true"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.92 }}
            transition={{ duration: 0.25, ease: STUDIO_EASE }}
            style={{ x: springX, y: springY }}
            className="hidden lg:block pointer-events-none fixed top-0 left-0 z-50 w-64 aspect-[4/3] rounded-xl overflow-hidden border border-white/20 bg-zinc-950 shadow-2xl"
          >
            <Image
              src={activePreviewImage}
              alt=""
              fill
              sizes="256px"
              className="object-cover"
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Certificate Lightbox Modal (Mobile & Desktop Click) */}
      {mounted &&
        createPortal(
          <AnimatePresence>
            {selectedItem && selectedItem.image && (
              <motion.div
                key={`cert-modal-${selectedItem.title}`}
                role="dialog"
                aria-modal="true"
                aria-labelledby="cert-modal-title"
                data-lenis-prevent
                initial={prefersReducedMotion ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={prefersReducedMotion ? undefined : { opacity: 0 }}
                transition={{ duration: 0.28, ease: STUDIO_EASE }}
                className="fixed inset-0 z-[9999] w-screen h-[100dvh] flex items-center justify-center p-4 sm:p-6 bg-black/90 backdrop-blur-xl pointer-events-auto"
                onClick={closeModal}
              >
                <motion.div
                  initial={
                    prefersReducedMotion
                      ? false
                      : {
                          opacity: 0,
                          y: 20,
                          scale: 0.96,
                          clipPath: "inset(4% 0% 4% 0% round 20px)",
                        }
                  }
                  animate={{
                    opacity: 1,
                    y: 0,
                    scale: 1,
                    clipPath: "inset(0% 0% 0% 0% round 20px)",
                  }}
                  exit={
                    prefersReducedMotion
                      ? undefined
                      : { opacity: 0, y: 12, scale: 0.97 }
                  }
                  transition={{ duration: 0.4, ease: STUDIO_EASE }}
                  className="relative w-full max-w-2xl bg-zinc-950 border border-white/15 rounded-2xl sm:rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[90dvh] pointer-events-auto"
                  onClick={(e) => e.stopPropagation()}
                >
                  {/* Close Button */}
                  <button
                    type="button"
                    onClick={closeModal}
                    aria-label="Close certificate preview"
                    className="absolute top-3.5 right-3.5 z-30 w-10 h-10 flex items-center justify-center rounded-full bg-zinc-900/90 text-white border border-white/25 hover:bg-white hover:text-zinc-950 transition-all shadow-xl active:scale-90 cursor-pointer"
                  >
                    <FiX className="w-5 h-5" />
                  </button>

                  {/* Certificate Image */}
                  <div className="relative w-full aspect-[4/3] bg-zinc-900 border-b border-white/10">
                    <Image
                      src={selectedItem.image}
                      alt={selectedItem.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 680px"
                      className="object-contain p-2 sm:p-4"
                      priority
                    />
                  </div>

                  {/* Certificate Metadata Footer */}
                  <div className="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                      <div className="flex items-center gap-2.5 text-xs text-zinc-400 mb-1">
                        <span className="font-mono">{selectedItem.year}</span>
                        <span>·</span>
                        <span className="uppercase tracking-wider">
                          {selectedItem.level}
                        </span>
                      </div>
                      <h4
                        id="cert-modal-title"
                        className="text-lg sm:text-xl font-semibold text-white tracking-tight"
                      >
                        {selectedItem.title}
                      </h4>
                      <p className="text-sm text-zinc-400 mt-0.5">
                        {selectedItem.issuer}
                      </p>
                    </div>

                    {selectedItem.url && (
                      <a
                        href={selectedItem.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-white text-zinc-950 text-xs sm:text-sm font-semibold hover:bg-zinc-200 transition-all shrink-0 active:scale-95"
                      >
                        <span>Verify Credential</span>
                        <FiArrowUpRight className="w-4 h-4" />
                      </a>
                    )}
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </div>
  );
}

export default AchievementsList;
