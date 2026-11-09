"use client";

import React, { useEffect, useRef, useState } from "react";
import { Renderer, Program, Mesh, Triangle, Vec2, Vec3 } from "ogl";
import {
  DEFAULT_SHADER_CONFIG,
  FRAGMENT_SHADER,
  VERTEX_SHADER,
  ShaderConfig,
} from "./heroShader";

interface HeroBackgroundProps {
  config?: Partial<ShaderConfig>;
  className?: string;
}

export default function HeroBackground({
  config: userConfig,
  className = "",
}: HeroBackgroundProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [useFallback, setUseFallback] = useState(() => {
    if (typeof window === "undefined") return false;
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  });

  // Store user config in a ref so useEffect doesn't constantly re-trigger
  const configRef = useRef({
    ...DEFAULT_SHADER_CONFIG,
    ...userConfig,
    colors: {
      ...DEFAULT_SHADER_CONFIG.colors,
      ...userConfig?.colors,
    },
  });

  useEffect(() => {
    // 1. Accessibility check: reduced motion preference
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const canvas = canvasRef.current;
    if (!canvas) return;

    const cfg = configRef.current;

    // 2. Initialize OGL WebGL context
    let renderer: Renderer;
    let gl: Renderer["gl"];
    try {
      renderer = new Renderer({
        canvas,
        alpha: false,
        antialias: false,
        depth: false,
        stencil: false,
        dpr: Math.min(window.devicePixelRatio || 1, 2),
        powerPreference: "high-performance",
      });
      gl = renderer.gl;
      if (!gl) {
        throw new Error("WebGL context not available");
      }
    } catch (err) {
      console.warn("Could not create WebGL renderer, falling back to CSS", err);
      setUseFallback(true);
      return;
    }

    // 3. Geometry: full-screen triangle covering viewport cleanly
    const geometry = new Triangle(gl);

    // 4. Uniforms setup
    const uniforms = {
      uTime: { value: 0 },
      uResolution: { value: new Vec2(window.innerWidth, window.innerHeight) },
      uMouse: { value: new Vec2(0.5, 0.5) },
      uSpeed: { value: cfg.speed },
      uGrainStrength: { value: cfg.grainStrength },
      uWaveScale: { value: cfg.waveScale },
      uContrast: { value: cfg.contrast },
      uColorBase: { value: new Vec3(...cfg.colors.base) },
      uColorMidDark: { value: new Vec3(...cfg.colors.midDark) },
      uColorMidLight: { value: new Vec3(...cfg.colors.midLight) },
      uColorHighlight: { value: new Vec3(...cfg.colors.highlight) },
    };

    // 5. Shader program & mesh
    let program: Program;
    let mesh: Mesh;
    try {
      program = new Program(gl, {
        vertex: VERTEX_SHADER,
        fragment: FRAGMENT_SHADER,
        uniforms,
        depthTest: false,
        depthWrite: false,
        cullFace: false,
      });

      if (!program.attributeLocations) {
        throw new Error("Program linking failed");
      }

      mesh = new Mesh(gl, { geometry, program, frustumCulled: false });
    } catch (err) {
      console.warn("Shader program initialization failed, using CSS fallback", err);
      setUseFallback(true);
      return;
    }

    // 6. Responsive sizing
    const handleResize = () => {
      const width = window.innerWidth;
      const height = window.innerHeight;
      renderer.setSize(width, height);
      uniforms.uResolution.value.set(width, height);
    };
    handleResize();
    window.addEventListener("resize", handleResize, { passive: true });

    // 7. Smooth mouse interaction with lerp
    const targetMouse = { x: 0.5, y: 0.5 };
    const currentMouse = { x: 0.5, y: 0.5 };

    const handlePointerMove = (e: MouseEvent) => {
      targetMouse.x = e.clientX / window.innerWidth;
      // Invert Y for WebGL coordinates
      targetMouse.y = 1.0 - e.clientY / window.innerHeight;
    };
    window.addEventListener("mousemove", handlePointerMove, { passive: true });

    // 8. Animation loop & visibility management
    let animationFrameId: number;
    let isTabVisible = !document.hidden;
    const startTime = performance.now();

    const render = () => {
      if (isTabVisible && mesh) {
        const elapsedTime = (performance.now() - startTime) / 1000;
        uniforms.uTime.value = elapsedTime;

        // Smooth mouse lerping
        currentMouse.x += (targetMouse.x - currentMouse.x) * cfg.mouseLerp;
        currentMouse.y += (targetMouse.y - currentMouse.y) * cfg.mouseLerp;
        uniforms.uMouse.value.set(currentMouse.x, currentMouse.y);

        renderer.render({ scene: mesh, frustumCull: false });
      }
      animationFrameId = requestAnimationFrame(render);
    };

    // Pause rendering when tab is inactive to preserve battery/GPU
    const handleVisibilityChange = () => {
      isTabVisible = !document.hidden;
    };
    document.addEventListener("visibilitychange", handleVisibilityChange);

    // Start loop
    animationFrameId = requestAnimationFrame(render);

    // 9. Cleanup on unmount
    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("mousemove", handlePointerMove);
      document.removeEventListener("visibilitychange", handleVisibilityChange);

      if (program) {
        try {
          program.remove();
        } catch {}
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className={`fixed inset-0 z-0 overflow-hidden pointer-events-none select-none bg-[#09090b] ${className}`}
      style={{ zIndex: 0 }}
      aria-hidden="true"
    >
      {useFallback ? (
        // High-contrast CSS satin fallback with blurred monochrome shapes & SVG film grain
        <div className="relative w-full h-full bg-[#09090b]">
          {/* Fluid monochromatic gradient blobs mimicking satin folds */}
          <div
            className="absolute -top-[20%] -right-[15%] w-[85vw] h-[85vw] rounded-full blur-[130px] opacity-70"
            style={{
              background:
                "radial-gradient(circle, rgba(161, 161, 170, 0.35) 0%, rgba(63, 63, 70, 0.15) 50%, transparent 75%)",
            }}
          />
          <div
            className="absolute top-[35%] -right-[10%] w-[65vw] h-[65vw] rounded-full blur-[150px] opacity-60"
            style={{
              background:
                "radial-gradient(circle, rgba(212, 212, 216, 0.28) 0%, rgba(39, 39, 42, 0.2) 60%, transparent 80%)",
            }}
          />
          <div
            className="absolute -bottom-[20%] -left-[10%] w-[70vw] h-[70vw] rounded-full blur-[110px] opacity-80"
            style={{
              background:
                "radial-gradient(circle, rgba(39, 39, 42, 0.5) 0%, rgba(9, 9, 11, 0.9) 60%, transparent 80%)",
            }}
          />

          {/* SVG film grain overlay */}
          <svg className="absolute inset-0 w-full h-full opacity-[0.06] pointer-events-none">
            <filter id="fallback-grain">
              <feTurbulence
                type="fractalNoise"
                baseFrequency="0.75"
                numOctaves="4"
                stitchTiles="stitch"
              />
              <feColorMatrix type="saturate" values="0" />
            </filter>
            <rect width="100%" height="100%" filter="url(#fallback-grain)" />
          </svg>
        </div>
      ) : (
        <canvas
          ref={canvasRef}
          className="absolute inset-0 w-full h-full block"
        />
      )}
    </div>
  );
}
