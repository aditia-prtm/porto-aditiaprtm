"use client";

import React, { useState, useCallback } from "react";
import { HeroCanvas } from "./HeroCanvas";
import { HeroFallback } from "./HeroFallback";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { useWebGLSupport } from "@/hooks/useWebGLSupport";
import type { HeroBackgroundConfig } from "./hero.config";

export interface HeroBackgroundProps {
  config?: Partial<HeroBackgroundConfig>;
  className?: string;
}

export function HeroBackground({ className = "" }: HeroBackgroundProps) {
  const prefersReducedMotion = usePrefersReducedMotion();
  const hasWebGL = useWebGLSupport();
  const [runtimeError, setRuntimeError] = useState(false);
  const [isCanvasReady, setIsCanvasReady] = useState(false);

  const handleError = useCallback(() => {
    setRuntimeError(true);
  }, []);

  const handleReady = useCallback(() => {
    setIsCanvasReady(true);
  }, []);

  const shouldUseOnlyFallback = prefersReducedMotion || !hasWebGL || runtimeError;

  return (
    <div
      className={`absolute inset-0 z-0 overflow-hidden pointer-events-none select-none bg-[#191a1a] ${className}`}
      aria-hidden="true"
    >
      {/* 1. Underlying high-res placeholder picture (instant display, zero flicker, mobile optimized) */}
      <HeroFallback />

      {/* 2. Interactive WebGL Unicorn Studio Canvas (identical to walaszczyk.studio) */}
      {!shouldUseOnlyFallback && (
        <HeroCanvas
          onError={handleError}
          onReady={handleReady}
          className={isCanvasReady ? "opacity-100" : "opacity-0"}
        />
      )}
    </div>
  );
}

export default HeroBackground;
