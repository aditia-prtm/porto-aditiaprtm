"use client";

import React, { useEffect, useRef, useState } from "react";

export interface HeroCanvasProps {
  className?: string;
  onError?: () => void;
  onReady?: () => void;
}

declare global {
  interface Window {
    UnicornStudio?: {
      init: () => Promise<unknown>;
      destroy: () => void;
      addScene: (options: unknown) => Promise<unknown>;
      scenes: unknown[];
    };
  }
}

export function HeroCanvas({ className = "", onError, onReady }: HeroCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let isMounted = true;

    async function initUnicorn() {
      try {
        // 1. Check WebGL support
        const testCanvas = document.createElement("canvas");
        const hasWebGL = !!(
          testCanvas.getContext("webgl2") || testCanvas.getContext("webgl")
        );
        if (!hasWebGL) {
          onError?.();
          return;
        }

        // 2. Ensure UnicornStudio script is loaded
        if (!window.UnicornStudio) {
          await new Promise<void>((resolve, reject) => {
            const existing = document.querySelector(
              'script[src="/hero/unicornStudio.umd.js"]'
            );
            if (existing) {
              if (window.UnicornStudio) {
                resolve();
              } else {
                existing.addEventListener("load", () => resolve(), { once: true });
                existing.addEventListener("error", () => reject(new Error("Failed to load script")), { once: true });
              }
              return;
            }

            const script = document.createElement("script");
            script.src = "/hero/unicornStudio.umd.js";
            script.async = true;
            script.onload = () => resolve();
            script.onerror = () =>
              reject(new Error("Failed to load /hero/unicornStudio.umd.js"));
            document.head.appendChild(script);
          });
        }

        if (!isMounted || !containerRef.current) return;

        // Reset initialized state on remount
        containerRef.current.removeAttribute("data-us-initialized");

        if (window.UnicornStudio?.init) {
          await window.UnicornStudio.init();
          if (isMounted) {
            setIsReady(true);
            onReady?.();
          }
        }
      } catch (err) {
        console.warn("HeroCanvas UnicornStudio error:", err);
        if (isMounted) {
          onError?.();
        }
      }
    }

    initUnicorn();

    return () => {
      isMounted = false;
      try {
        if (window.UnicornStudio?.destroy) {
          window.UnicornStudio.destroy();
        }
      } catch {}
      if (container) {
        container.removeAttribute("data-us-initialized");
        container.innerHTML = "";
      }
    };
  }, [onError, onReady]);

  return (
    <div
      ref={containerRef}
      data-us-production="true"
      data-us-lazyload="true"
      data-us-project-src="/hero/hero.json"
      data-us-scale="0.75"
      data-us-dpi="1.5"
      data-us-fps="30"
      className={`absolute inset-0 w-full h-full overflow-hidden transition-opacity duration-1000 ${
        isReady ? "opacity-100" : "opacity-0"
      } ${className}`}
      aria-hidden="true"
    />
  );
}

export default HeroCanvas;
