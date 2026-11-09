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

export function HeroBackground({ config, className = "" }: HeroBackgroundProps) {
  const prefersReducedMotion = usePrefersReducedMotion();
  const hasWebGL = useWebGLSupport();
  const [runtimeError, setRuntimeError] = useState(false);

  const handleError = useCallback(() => {
    setRuntimeError(true);
  }, []);

  const shouldUseFallback = prefersReducedMotion || !hasWebGL || runtimeError;

  return (
    <div
      className={`fixed inset-0 z-0 overflow-hidden pointer-events-none select-none bg-[#09090b] ${className}`}
      aria-hidden="true"
    >
      {shouldUseFallback ? (
        <HeroFallback />
      ) : (
        <HeroCanvas config={config} onError={handleError} />
      )}
    </div>
  );
}

export default HeroBackground;
