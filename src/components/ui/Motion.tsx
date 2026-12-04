"use client";

import React, { useRef } from "react";
import { motion, useInView, type HTMLMotionProps } from "framer-motion";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { cn } from "@/lib/cn";

/**
 * The signature Awwwards / Studio cubic bezier curve.
 * Starts with high punchy velocity and glides to a stop like liquid silk.
 */
export const STUDIO_EASE = [0.16, 1, 0.3, 1] as const;

export interface FadeUpProps extends HTMLMotionProps<"div"> {
  delay?: number;
  duration?: number;
  distance?: number;
  blur?: number;
  className?: string;
  children: React.ReactNode;
}

/**
 * Smooth upward glide with opacity fade and initial blur, triggered when entering view.
 */
export function FadeUp({
  delay = 0,
  duration = 0.8,
  distance = 24,
  blur = 8,
  className = "",
  children,
  ...props
}: FadeUpProps) {
  const prefersReducedMotion = usePrefersReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: distance, filter: `blur(${blur}px)` }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, amount: 0.05 }}
      transition={{
        duration,
        delay,
        ease: STUDIO_EASE,
      }}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  );
}

export interface TextRevealProps {
  children: React.ReactNode;
  delay?: number;
  duration?: number;
  className?: string;
  as?: "h1" | "h2" | "h3" | "h4" | "p" | "div" | "span";
}

/**
 * Editorial masked title reveal.
 * Slides text up cleanly from behind an overflow-hidden mask with subtle rotation settle.
 */
export function TextReveal({
  children,
  delay = 0,
  duration = 0.9,
  className = "",
}: TextRevealProps) {
  const prefersReducedMotion = usePrefersReducedMotion();
  const containerRef = useRef<HTMLSpanElement>(null);
  const isInView = useInView(containerRef, { once: true, amount: "some" });

  if (prefersReducedMotion) {
    return <span className={className}>{children}</span>;
  }

  return (
    <span
      ref={containerRef}
      className={cn(
        "inline-block overflow-hidden align-bottom pb-[0.1em] -mb-[0.1em]",
        className
      )}
    >
      <motion.span
        initial={{ y: "110%", rotate: 1.2, filter: "blur(6px)" }}
        animate={
          isInView
            ? { y: "0%", rotate: 0, filter: "blur(0px)" }
            : { y: "110%", rotate: 1.2, filter: "blur(6px)" }
        }
        transition={{
          duration,
          delay,
          ease: STUDIO_EASE,
        }}
        className="inline-block origin-top-left will-change-transform"
      >
        {children}
      </motion.span>
    </span>
  );
}

/**
 * Animated 1px editorial hairline divider that draws itself from left to right.
 */
export function HairlineDivider({
  className = "",
  delay = 0,
}: {
  className?: string;
  delay?: number;
}) {
  const prefersReducedMotion = usePrefersReducedMotion();

  if (prefersReducedMotion) {
    return <div className={`w-full h-px bg-white/10 ${className}`} aria-hidden="true" />;
  }

  return (
    <motion.div
      aria-hidden="true"
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.95, delay, ease: STUDIO_EASE }}
      className={`w-full h-px bg-white/10 origin-left ${className}`}
    />
  );
}

export interface StaggerGroupProps extends HTMLMotionProps<"div"> {
  stagger?: number;
  delay?: number;
  className?: string;
  children: React.ReactNode;
}

/**
 * Orchestrates a cascade of children entering view.
 */
export function StaggerGroup({
  stagger = 0.1,
  delay = 0,
  className = "",
  children,
  ...props
}: StaggerGroupProps) {
  const prefersReducedMotion = usePrefersReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.05 }}
      variants={{
        hidden: {},
        show: {
          transition: {
            staggerChildren: stagger,
            delayChildren: delay,
          },
        },
      }}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  );
}

export interface StaggerItemProps extends HTMLMotionProps<"div"> {
  distance?: number;
  duration?: number;
  blur?: number;
  className?: string;
  children: React.ReactNode;
}

export function StaggerItem({
  distance = 24,
  duration = 0.75,
  blur = 8,
  className = "",
  children,
  ...props
}: StaggerItemProps) {
  const prefersReducedMotion = usePrefersReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: distance, filter: `blur(${blur}px)` },
        show: {
          opacity: 1,
          y: 0,
          filter: "blur(0px)",
          transition: {
            duration,
            ease: STUDIO_EASE,
          },
        },
      }}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  );
}

export interface ScaleRevealProps extends HTMLMotionProps<"div"> {
  delay?: number;
  duration?: number;
  blur?: number;
  className?: string;
  children: React.ReactNode;
}

/**
 * Editorial card reveal with soft scale-up and initial blur.
 */
export function ScaleReveal({
  delay = 0,
  duration = 0.85,
  blur = 8,
  className = "",
  children,
  ...props
}: ScaleRevealProps) {
  const prefersReducedMotion = usePrefersReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96, y: 16, filter: `blur(${blur}px)` }}
      whileInView={{ opacity: 1, scale: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, amount: 0.05 }}
      transition={{
        duration,
        delay,
        ease: STUDIO_EASE,
      }}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  );
}
