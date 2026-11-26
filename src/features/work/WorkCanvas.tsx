"use client";

import React, { useEffect, useRef, useCallback } from "react";
import * as THREE from "three";
import gsap from "gsap";
import { useLenis } from "lenis/react";
import type { WorkProject } from "@/data/work";
import { workVertexShader, workFragmentShader } from "./shaders";
import { initScrollDebugger, hookLenis, logCarouselWheelEvent } from "./scrollDebugger";
import { getLayout, type WorkLayoutMetrics } from "./layout";

// ==========================================
// Tunable Reel & WebGL Physics Constants
// (All exposed at the top of the file)
// ==========================================
export const DEFAULT_CAMERA_D = 800; // Camera perspective distance (px)
export const VEL_GAIN = 0.25; // Velocity scale boost gain
export const DEFAULT_RGB_SPLIT = 0.035; // Chromatic aberration strength on movement

// Damping & Interaction Constants (Lenis Parity)
export const LAMBDA = 6.8; // Damping rate (independent of frame rate, matches Lenis lerp 0.09)
export const K_MOMENTUM = 0.32; // Release velocity multiplier for reel flick jump
export const MAX_SNAP_JUMP = 2; // Clamp maximum slide jump to +-2 slides
export const WHEEL_SENSITIVITY = 1.0; // Horizontal wheel / trackpad sensitivity
export const DRAG_SAMPLE_WINDOW_MS = 100; // Pointer release velocity sample window

export interface WorkCanvasProps {
  projects: WorkProject[];
  activeIndex: number;
  onActiveIndexChange: (index: number) => void;
  onProjectClick?: (project: WorkProject) => void;
  prefersReducedMotion?: boolean;
}

/**
 * Continuous wrap function: maps val into range [min, max)
 */
function wrap(val: number, min: number, max: number): number {
  const range = max - min;
  return ((((val - min) % range) + range) % range) + min;
}

/**
 * Dev-only analytical calibration runner
 * Replicates the vertex shader projection math and prints PASS/FAIL table
 */
function runBendCalibration(
  vw: number,
  vh: number,
  layout: WorkLayoutMetrics
) {
  const samplePoints = [
    { nx: 0.500, target: 1.02 },
    { nx: 0.645, target: 1.04 },
    { nx: 0.709, target: 1.05 },
    { nx: 0.772, target: 1.10 },
    { nx: 0.835, target: 1.19 },
    { nx: 0.972, target: 1.43 },
  ];

  const tableData: Array<{
    nx: string;
    "Target Skala": string;
    "Hasil Skala": string;
    Status: "PASS" | "FAIL";
  }> = [];

  const uHalfW = vw * 0.5;

  samplePoints.forEach(({ nx, target }) => {
    const wx = nx * uHalfW;
    const a = Math.min(Math.abs(wx / uHalfW), 1.6);
    const t = Math.max(Math.abs(wx) - layout.deadPx, 0.0) / layout.flareLen;
    const f = Math.pow(t, layout.uPow);
    const sMul = 1.0 + layout.uSBase * a * a + layout.uSFlare * f * 1.0;
    const diff = Math.abs(sMul - target);
    tableData.push({
      nx: nx.toFixed(3),
      "Target Skala": target.toFixed(2),
      "Hasil Skala": sMul.toFixed(3),
      Status: diff <= 0.04 ? "PASS" : "FAIL",
    });
  });

  // Target lift at nx = 0.972: 0.092 * vh (+-0.02 * vh)
  const wx972 = 0.972 * uHalfW;
  const t972 = Math.max(Math.abs(wx972) - layout.deadPx, 0.0) / layout.flareLen;
  const f972 = Math.pow(t972, layout.uPow);
  const lift972Ratio = (layout.lift * f972) / vh;
  const liftDiff = Math.abs(lift972Ratio - 0.092);
  tableData.push({
    nx: "0.972 (Lift)",
    "Target Skala": "0.092 * vH",
    "Hasil Skala": `${lift972Ratio.toFixed(3)} * vH`,
    Status: liftDiff <= 0.02 ? "PASS" : "FAIL",
  });

  // Plane tengah: corner nx = planeW/2 / uHalfW
  const wxCorner = layout.planeW / 2;
  const aCorner = wxCorner / uHalfW;
  const tCorner = Math.max(wxCorner - layout.deadPx, 0.0) / layout.flareLen;
  const fCorner = Math.pow(tCorner, layout.uPow);
  const sMulCorner = 1.0 + layout.uSBase * aCorner * aCorner + layout.uSFlare * fCorner * 1.0;
  tableData.push({
    nx: "Corner (Tengah)",
    "Target Skala": "<= 1.030",
    "Hasil Skala": sMulCorner.toFixed(3),
    Status: sMulCorner <= 1.03 ? "PASS" : "FAIL",
  });

  console.log(`[WorkCanvas] Bend Calibration Table (${layout.isMobile ? "Mobile" : "Desktop"} ${vw}x${vh}):`);
  console.table(tableData);
}

export function WorkCanvas({
  projects,
  activeIndex,
  onActiveIndexChange,
  onProjectClick,
  prefersReducedMotion = false,
}: WorkCanvasProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const lenis = useLenis();

  // Stable callback refs
  const onActiveIndexChangeRef = useRef(onActiveIndexChange);
  useEffect(() => {
    onActiveIndexChangeRef.current = onActiveIndexChange;
  }, [onActiveIndexChange]);

  const onProjectClickRef = useRef(onProjectClick);
  useEffect(() => {
    onProjectClickRef.current = onProjectClick;
  }, [onProjectClick]);

  const totalProjects = projects.length;
  const halfN = totalProjects / 2;

  // Single target-and-follow state model
  const stateRef = useRef({
    target: activeIndex, // Float, slide index units. All inputs ONLY modify target.
    current: activeIndex, // Float, smoothed rendered position.
    prevCurrent: activeIndex,
    smoothedVelocity: 0,
    uVelocity: 0,
    isDragging: false,
    dragStartX: 0,
    dragStartY: 0,
    startTarget: activeIndex,
    hasDragged: false,
    isSwipeHorizontal: null as boolean | null,
    dragHistory: [] as { x: number; time: number }[],
    isVisible: true,
  });

  const wheelTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  // Live tunable parameters for GUI and rendering
  const paramsRef = useRef({
    cameraD: DEFAULT_CAMERA_D,
    velGain: VEL_GAIN,
    rgbSplit: DEFAULT_RGB_SPLIT,
  });

  const layoutRef = useRef<WorkLayoutMetrics>(getLayout(1000, 800, DEFAULT_CAMERA_D));

  useEffect(() => {
    const container = mountRef.current;
    if (!container || totalProjects === 0) return;

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    const layout = getLayout(width, height, paramsRef.current.cameraD);
    layoutRef.current = layout;

    // 1. Scene, Camera (1 unit = 1 px), and Renderer
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(layout.fov, width / height, 1, 5000);
    camera.position.set(0, 0, layout.D);
    camera.lookAt(0, 0, 0);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));

    // MASALAH 1: Set toneMapping to NoToneMapping to prevent color crushing / saturation shifts
    renderer.toneMapping = THREE.NoToneMapping;
    // MASALAH 2: Transparent canvas background, no dark overlay box
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    // Ensure GSAP ticker does not skip frames when sync-running with Lenis
    gsap.ticker.lagSmoothing(0);

    const maxAnisotropy = renderer.capabilities.getMaxAnisotropy();
    const textureLoader = new THREE.TextureLoader();
    const meshes: THREE.Mesh<THREE.PlaneGeometry, THREE.ShaderMaterial>[] = [];
    const slideTextures: THREE.Texture[][] = projects.map(() => []);
    const slideFrameIndices: number[] = projects.map(() => 0);
    const slideElapsed: number[] = projects.map(() => 0);

    const configureTexture = (loadedTex: THREE.Texture) => {
      // NoColorSpace passes raw bytes directly without linear gamma conversion
      loadedTex.colorSpace = THREE.NoColorSpace;
      loadedTex.generateMipmaps = true;
      loadedTex.minFilter = THREE.LinearMipmapLinearFilter;
      loadedTex.magFilter = THREE.LinearFilter;
      loadedTex.anisotropy = maxAnisotropy;
    };

    const applyTextureToMesh = (
      mesh: THREE.Mesh<THREE.PlaneGeometry, THREE.ShaderMaterial>,
      tex: THREE.Texture
    ) => {
      mesh.material.uniforms.uTexture.value = tex;
      const img = tex.image as { width?: number; height?: number } | undefined;
      if (img && img.width && img.height) {
        mesh.material.uniforms.uImageRes.value.set(img.width, img.height);
      }
    };

    // Fallback neutral 1x1 canvas texture
    const fallbackCanvas = document.createElement("canvas");
    fallbackCanvas.width = 4;
    fallbackCanvas.height = 4;
    const fallbackCtx = fallbackCanvas.getContext("2d");
    if (fallbackCtx) {
      fallbackCtx.fillStyle = "#18181b";
      fallbackCtx.fillRect(0, 0, 4, 4);
    }
    const fallbackTexture = new THREE.CanvasTexture(fallbackCanvas);

    // PlaneGeometry with responsive segX x segY segments
    const geometry = new THREE.PlaneGeometry(layout.planeW, layout.planeH, layout.segX, layout.segY);

    // 2. Build Meshes: 100% Edge-to-Edge Photo Plane, No background panel, No inset padding
    projects.forEach((project, idx) => {
      const material = new THREE.ShaderMaterial({
        vertexShader: workVertexShader,
        fragmentShader: workFragmentShader,
        uniforms: {
          uTexture: { value: fallbackTexture },
          uHalfW: { value: layout.vw * 0.5 },
          uD: { value: layout.D },
          uDeadPx: { value: layout.deadPx },
          uFlareLen: { value: layout.flareLen },
          uPow: { value: layout.uPow },
          uSBase: { value: prefersReducedMotion ? 0.0 : layout.uSBase },
          uSFlare: { value: prefersReducedMotion ? 0.0 : layout.uSFlare },
          uLift: { value: prefersReducedMotion ? 0.0 : layout.lift },
          uVelBoost: { value: 1.0 },
          uVelocity: { value: 0.0 },
          uRgbSplit: { value: prefersReducedMotion ? 0.0 : paramsRef.current.rgbSplit },
          uPlaneRes: { value: new THREE.Vector2(layout.planeW, layout.planeH) },
          uImageRes: { value: new THREE.Vector2(16, 9) },
          uFocus: {
            value: new THREE.Vector2(project.focus?.[0] ?? 0.5, project.focus?.[1] ?? 0.35),
          },
        },
        toneMapped: false,
        transparent: false,
        side: THREE.DoubleSide,
      });

      const mesh = new THREE.Mesh(geometry, material);
      mesh.position.y = layout.centerY;
      mesh.userData = { project, index: idx };
      scene.add(mesh);
      meshes.push(mesh);

      // Preload gallery textures if provided, otherwise fall back to single candidate
      if (project.gallery && project.gallery.length > 0) {
        project.gallery.forEach((src, frameIdx) => {
          textureLoader.load(src, (loadedTex) => {
            configureTexture(loadedTex);
            slideTextures[idx][frameIdx] = loadedTex;
            if (frameIdx === 0) {
              applyTextureToMesh(mesh, loadedTex);
            }
          });
        });
      } else {
        const isMobile = (container.clientWidth || window.innerWidth) < 768;
        const imageCandidates = [
          isMobile && project.imageMobile,
          isMobile && `/work/${project.slug}-m.webp`,
          `/work/${project.slug}.webp`,
          project.image,
        ].filter(Boolean) as string[];

        const loadFirstValidImage = (candidateIndex: number) => {
          if (candidateIndex >= imageCandidates.length) return;
          const src = imageCandidates[candidateIndex];

          textureLoader.load(
            src,
            (loadedTex) => {
              configureTexture(loadedTex);
              slideTextures[idx][0] = loadedTex;
              applyTextureToMesh(mesh, loadedTex);
            },
            undefined,
            () => {
              loadFirstValidImage(candidateIndex + 1);
            }
          );
        };

        loadFirstValidImage(0);
      }
    });

    const raycaster = new THREE.Raycaster();
    const mouse = new THREE.Vector2();

    // 3. Render Tick via gsap.ticker (Frame-rate independent target-and-follow damping)
    let lastActiveIdx = ((Math.round(stateRef.current.target) % totalProjects) + totalProjects) % totalProjects;
    const DEFAULT_FLIPBOOK_INTERVAL = 0.45; // fallback seconds per frame

    const renderTick = (_time: number, deltaTime: number) => {
      if (!stateRef.current.isVisible) return;

      const state = stateRef.current;
      const dt = Math.min(deltaTime / 1000, 0.1);

      // MASALAH 4: Target-and-follow model with frame-rate independent exponential damping
      // current += (target - current) * (1 - exp(-LAMBDA * dt))
      const factor = 1 - Math.exp(-LAMBDA * dt);
      state.current += (state.target - state.current) * factor;

      // Calculate velocity for shaders: (current - prevCurrent) / dt
      const instantVelocity = (state.current - state.prevCurrent) / Math.max(dt, 0.001);
      state.prevCurrent = state.current;
      state.smoothedVelocity += (instantVelocity - state.smoothedVelocity) * 0.15;
      state.uVelocity = Math.max(-1.5, Math.min(1.5, state.smoothedVelocity * 0.08));

      // Active slide calculation (infinite circular wrap)
      const rawInt = Math.round(state.current) % totalProjects;
      const currentNormalizedIdx = (rawInt + totalProjects) % totalProjects;

      if (currentNormalizedIdx !== lastActiveIdx) {
        lastActiveIdx = currentNormalizedIdx;
        onActiveIndexChangeRef.current(currentNormalizedIdx);
      }

      // Cycle gallery frames independently per project based on project.galleryInterval
      if (!prefersReducedMotion && !state.isDragging) {
        for (let i = 0; i < meshes.length; i++) {
          const textures = slideTextures[i];
          if (!textures || textures.length <= 1) continue;

          const interval = Math.max(
            0.05,
            projects[i].galleryInterval ?? DEFAULT_FLIPBOOK_INTERVAL
          );
          slideElapsed[i] += dt;
          if (slideElapsed[i] >= interval) {
            slideElapsed[i] -= interval;
            const nextFrame = (slideFrameIndices[i] + 1) % textures.length;
            const nextTex = textures[nextFrame];
            if (nextTex) {
              slideFrameIndices[i] = nextFrame;
              applyTextureToMesh(meshes[i], nextTex);
            }
          }
        }
      }

      const layout = layoutRef.current;
      const curStride = layout.pitch;
      const curPlaneY = layout.centerY;

      const clampedVel = Math.min(Math.abs(state.uVelocity), 1.0);
      const velBoost = prefersReducedMotion ? 1.0 : (1.0 + paramsRef.current.velGain * clampedVel);

      // Position each slide using infinite wrap: d = wrap(i - current, -n/2, n/2)
      // Continuous current prevents any visual jump during motion
      meshes.forEach((mesh, i) => {
        const d = wrap(i - state.current, -halfN, halfN);
        const absD = Math.abs(d);

        mesh.position.x = d * curStride;
        mesh.position.y = curPlaneY;
        mesh.position.z = 0;

        // Culling: only render visible slides
        mesh.visible = absD <= 2.2;

        mesh.material.uniforms.uVelocity.value = state.uVelocity;
        mesh.material.uniforms.uVelBoost.value = velBoost;
      });

      renderer.render(scene, camera);
    };

    gsap.ticker.add(renderTick);

    // 4. Pointer Events: Drag + Sample Velocity + Magnetic Snap
    const handlePointerDown = (e: PointerEvent) => {
      if (e.button !== 0 && e.pointerType === "mouse") return;

      const state = stateRef.current;
      state.isDragging = true;
      state.dragStartX = e.clientX;
      state.dragStartY = e.clientY;
      state.startTarget = state.target;
      state.hasDragged = false;
      state.isSwipeHorizontal = null;
      state.dragHistory = [{ x: e.clientX, time: performance.now() }];
      // Do NOT setPointerCapture on pointerdown - wait until directional gesture is proven
    };

    const handlePointerMove = (e: PointerEvent) => {
      const state = stateRef.current;
      if (!state.isDragging) return;

      const dx = e.clientX - state.dragStartX;
      const dy = e.clientY - state.dragStartY;
      const absX = Math.abs(dx);
      const absY = Math.abs(dy);

      // Determine gesture direction after threshold (>= 8px)
      if (state.isSwipeHorizontal === null) {
        if (absX >= 8 || absY >= 8) {
          if (absX > absY) {
            state.isSwipeHorizontal = true;
            try {
              container.setPointerCapture(e.pointerId);
            } catch {
              // Safe fallback
            }
          } else {
            // Vertical scroll dominant: release control completely to browser / Lenis
            state.isSwipeHorizontal = false;
            state.isDragging = false;
            return;
          }
        } else {
          return; // Deadzone before threshold
        }
      }

      if (state.isSwipeHorizontal) {
        if (absX > 6) {
          state.hasDragged = true;
        }

        const curStride = layoutRef.current.pitch;

        // During drag, target follows pointer 1:1 (without touching current directly)
        state.target = state.startTarget - dx / curStride;

        const now = performance.now();
        state.dragHistory.push({ x: e.clientX, time: now });

        // Prune history older than sample window (~100ms)
        state.dragHistory = state.dragHistory.filter((pt) => now - pt.time <= DRAG_SAMPLE_WINDOW_MS);
      }
    };

    const handlePointerUp = (e: PointerEvent) => {
      const state = stateRef.current;
      if (!state.isDragging && !state.hasDragged) return;
      state.isDragging = false;

      try {
        if (container.hasPointerCapture(e.pointerId)) {
          container.releasePointerCapture(e.pointerId);
        }
      } catch {
        // Safe fallback
      }

      const curStride = layoutRef.current.pitch;

      // A. Click Handling (< 6px movement)
      if (!state.hasDragged) {
        const rect = container.getBoundingClientRect();
        mouse.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        mouse.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;

        raycaster.setFromCamera(mouse, camera);
        const intersects = raycaster.intersectObjects(meshes);

        if (intersects.length > 0) {
          const hitMesh = intersects[0].object as THREE.Mesh;
          const hitIndex = hitMesh.userData.index as number;
          const project = hitMesh.userData.project as WorkProject;

          const currentNormalized = ((Math.round(state.target) % totalProjects) + totalProjects) % totalProjects;

          if (hitIndex === currentNormalized) {
            // Clicked active slide -> open project modal / href
            if (onProjectClickRef.current) {
              onProjectClickRef.current(project);
            }
          } else {
            // Clicked side slide -> change target to snap to it
            const delta = wrap(hitIndex - currentNormalized, -halfN, halfN);
            state.target = Math.round(state.target) + Math.round(delta);
          }
        }
        return;
      }

      // B. Release with Momentum & Magnetic Snap
      // Calculate release velocity from the last ~100ms
      const now = performance.now();
      const recent = state.dragHistory.filter((pt) => now - pt.time <= DRAG_SAMPLE_WINDOW_MS);

      let releaseVelocity = 0;
      if (recent.length >= 2) {
        const first = recent[0];
        const last = recent[recent.length - 1];
        const dtMs = Math.max(1, last.time - first.time);
        const distPx = last.x - first.x;
        // Release velocity in slide units per second
        releaseVelocity = -(distPx / curStride) / (dtMs / 1000);
      }

      // target = round(target + clamp(velocity * K, -2, 2))
      let jump = Math.round(releaseVelocity * K_MOMENTUM);
      jump = Math.max(-MAX_SNAP_JUMP, Math.min(MAX_SNAP_JUMP, jump));

      // Snap is purely a target change; damping smoothly glides current into target
      state.target = Math.round(state.target + jump);
    };

    // 5. Horizontal Wheel / Trackpad Handling
    const handleWheel = (e: WheelEvent) => {
      logCarouselWheelEvent(e);

      // Rule 1: Vertical dominant -> return IMMEDIATELY without preventDefault, stopPropagation, or state changes
      if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) {
        return;
      }

      // Only horizontal dominant: intercept carousel and prevent default
      e.preventDefault();
      e.stopPropagation();

      const curStride = layoutRef.current.pitch;

      stateRef.current.target += (e.deltaX / curStride) * WHEEL_SENSITIVITY;

      // Snap to nearest integer after ~120ms without wheel events
      if (wheelTimeoutRef.current) clearTimeout(wheelTimeoutRef.current);
      wheelTimeoutRef.current = setTimeout(() => {
        stateRef.current.target = Math.round(stateRef.current.target);
      }, 120);
    };

    // 6. Keyboard Navigation
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!stateRef.current.isVisible) return;
      if (e.key === "ArrowRight") {
        stateRef.current.target = Math.round(stateRef.current.target) + 1;
      } else if (e.key === "ArrowLeft") {
        stateRef.current.target = Math.round(stateRef.current.target) - 1;
      }
    };

    // 7. Resize Handler
    const handleResize = () => {
      if (!container) return;
      const newWidth = container.clientWidth || window.innerWidth;
      const newHeight = container.clientHeight || window.innerHeight;

      const newLayout = getLayout(newWidth, newHeight, paramsRef.current.cameraD);
      layoutRef.current = newLayout;

      camera.aspect = newWidth / newHeight;
      camera.fov = newLayout.fov;
      camera.position.set(0, 0, newLayout.D);
      camera.updateProjectionMatrix();

      renderer.setSize(newWidth, newHeight);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));

      const newGeometry = new THREE.PlaneGeometry(
        newLayout.planeW,
        newLayout.planeH,
        newLayout.segX,
        newLayout.segY
      );

      meshes.forEach((mesh) => {
        mesh.geometry.dispose();
        mesh.geometry = newGeometry;
        mesh.position.y = newLayout.centerY;
        mesh.material.uniforms.uHalfW.value = newLayout.vw * 0.5;
        mesh.material.uniforms.uD.value = newLayout.D;
        mesh.material.uniforms.uDeadPx.value = newLayout.deadPx;
        mesh.material.uniforms.uFlareLen.value = newLayout.flareLen;
        mesh.material.uniforms.uLift.value = prefersReducedMotion ? 0.0 : newLayout.lift;
        mesh.material.uniforms.uSBase.value = prefersReducedMotion ? 0.0 : newLayout.uSBase;
        mesh.material.uniforms.uSFlare.value = prefersReducedMotion ? 0.0 : newLayout.uSFlare;
        mesh.material.uniforms.uPlaneRes.value.set(newLayout.planeW, newLayout.planeH);
      });

      if (showDebug) {
        runBendCalibration(newWidth, newHeight, newLayout);
      }
    };

    // 8. Intersection Observer
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          stateRef.current.isVisible = entry.isIntersecting;
        });
      },
      { threshold: 0.1 }
    );
    observer.observe(container);

    // 9. lil-gui Development Tuning Panel (Only in development AND when ?debug is present in URL)
    let guiInstance: any = null;
    const showDebug =
      process.env.NODE_ENV === "development" &&
      typeof window !== "undefined" &&
      window.location.search.includes("debug");

    if (showDebug) {
      runBendCalibration(width, height, layout);
      initScrollDebugger(lenis);

      import("lil-gui").then(({ default: GUI }) => {
        const gui = new GUI({ title: "Work WebGL Reel Tuner" });
        guiInstance = gui;
        gui.close(); // Start collapsed per requirement

        gui.add(paramsRef.current, "velGain", 0.0, 1.0, 0.05).name("velGain");
        gui.add(paramsRef.current, "rgbSplit", 0.0, 0.1, 0.005).name("rgbSplit").onChange((v: number) => {
          meshes.forEach((m) => { m.material.uniforms.uRgbSplit.value = v; });
        });
        gui.add(paramsRef.current, "cameraD", 500, 1400, 10).name("uD (Camera D)").onChange(() => {
          handleResize();
        });

        gui.add({
          runCalibration: () => {
            const w = container.clientWidth || window.innerWidth;
            const h = container.clientHeight || window.innerHeight;
            runBendCalibration(w, h, layoutRef.current);
          },
        }, "runCalibration").name("Run Calibration");
      }).catch(() => {
        // lil-gui optional load
      });
    }

    // Attach listeners
    container.addEventListener("wheel", handleWheel, { passive: false });
    container.addEventListener("pointerdown", handlePointerDown);
    container.addEventListener("pointermove", handlePointerMove);
    container.addEventListener("pointerup", handlePointerUp);
    container.addEventListener("pointercancel", handlePointerUp);
    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("resize", handleResize);
    window.addEventListener("orientationchange", handleResize);

    return () => {
      gsap.ticker.remove(renderTick);
      if (wheelTimeoutRef.current) clearTimeout(wheelTimeoutRef.current);
      if (guiInstance) guiInstance.destroy();
      observer.disconnect();

      container.removeEventListener("wheel", handleWheel);
      container.removeEventListener("pointerdown", handlePointerDown);
      container.removeEventListener("pointermove", handlePointerMove);
      container.removeEventListener("pointerup", handlePointerUp);
      container.removeEventListener("pointercancel", handlePointerUp);
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("orientationchange", handleResize);

      slideTextures.forEach((textures) => {
        textures.forEach((tex) => tex?.dispose());
      });

      meshes.forEach((mesh) => {
        mesh.geometry.dispose();
        if (mesh.material.uniforms.uTexture.value) {
          mesh.material.uniforms.uTexture.value.dispose();
        }
        mesh.material.dispose();
      });

      geometry.dispose();
      fallbackTexture.dispose();
      renderer.dispose();

      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [totalProjects, halfN, prefersReducedMotion]);

  return (
    <div
      ref={mountRef}
      className="relative w-full h-full cursor-grab active:cursor-grabbing select-none"
      style={{ touchAction: "pan-y" }}
      aria-hidden="true"
    />
  );
}

export default WorkCanvas;
