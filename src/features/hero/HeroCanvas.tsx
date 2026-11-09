"use client";

import React, { useEffect, useRef } from "react";
import { Renderer, Program, Mesh, Triangle, Vec2, Vec3 } from "ogl";
import { vertexShader } from "./hero.vert";
import { fragmentShader } from "./hero.frag";
import { heroConfig, type HeroBackgroundConfig } from "./hero.config";

export interface HeroCanvasProps {
  config?: Partial<HeroBackgroundConfig>;
  className?: string;
  onError?: () => void;
}

export function HeroCanvas({
  config: userConfig,
  className = "",
  onError,
}: HeroCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const configRef = useRef<HeroBackgroundConfig>({
    ...heroConfig,
    ...userConfig,
    colors: {
      ...heroConfig.colors,
      ...userConfig?.colors,
    },
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const cfg = configRef.current;

    // 1. Initialize WebGL Renderer
    let renderer: Renderer;
    let gl: Renderer["gl"];
    try {
      renderer = new Renderer({
        canvas,
        alpha: false,
        antialias: false,
        depth: false,
        stencil: false,
        dpr: Math.min(window.devicePixelRatio || 1, cfg.maxDpr),
        powerPreference: "high-performance",
      });
      gl = renderer.gl;
      if (!gl) {
        onError?.();
        return;
      }
    } catch {
      onError?.();
      return;
    }

    // 2. Geometry
    const geometry = new Triangle(gl);

    // 3. Uniforms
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

    // 4. Program & Mesh
    let program: Program;
    let mesh: Mesh;
    try {
      program = new Program(gl, {
        vertex: vertexShader,
        fragment: fragmentShader,
        uniforms,
        depthTest: false,
        depthWrite: false,
        cullFace: false,
      });
      mesh = new Mesh(gl, { geometry, program, frustumCulled: false });
    } catch {
      onError?.();
      return;
    }

    // 5. Responsive sizing with ResizeObserver
    const handleResize = () => {
      const width = window.innerWidth;
      const height = window.innerHeight;
      renderer.setSize(width, height);
      uniforms.uResolution.value.set(width, height);
    };
    handleResize();
    window.addEventListener("resize", handleResize, { passive: true });

    // 6. Smooth mouse tracking
    const targetMouse = { x: 0.5, y: 0.5 };
    const currentMouse = { x: 0.5, y: 0.5 };

    const handlePointerMove = (e: MouseEvent) => {
      targetMouse.x = e.clientX / window.innerWidth;
      targetMouse.y = 1.0 - e.clientY / window.innerHeight;
    };
    window.addEventListener("mousemove", handlePointerMove, { passive: true });

    // 7. Render Loop with tab visibility pausing
    let animationFrameId: number;
    let isTabVisible = !document.hidden;
    const startTime = performance.now();

    const render = () => {
      if (isTabVisible && mesh) {
        const elapsedTime = (performance.now() - startTime) / 1000;
        uniforms.uTime.value = elapsedTime;

        currentMouse.x += (targetMouse.x - currentMouse.x) * cfg.mouseLerp;
        currentMouse.y += (targetMouse.y - currentMouse.y) * cfg.mouseLerp;
        uniforms.uMouse.value.set(currentMouse.x, currentMouse.y);

        renderer.render({ scene: mesh, frustumCull: false });
      }
      animationFrameId = requestAnimationFrame(render);
    };

    const handleVisibilityChange = () => {
      isTabVisible = !document.hidden;
    };
    document.addEventListener("visibilitychange", handleVisibilityChange);

    animationFrameId = requestAnimationFrame(render);

    // 8. Unmount Cleanup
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
  }, [onError]);

  return (
    <canvas
      ref={canvasRef}
      className={`absolute inset-0 w-full h-full block ${className}`}
      aria-hidden="true"
    />
  );
}

