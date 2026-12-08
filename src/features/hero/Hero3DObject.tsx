"use client";

import React, { useEffect, useRef } from "react";
import * as THREE from "three";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { useWebGLSupport } from "@/hooks/useWebGLSupport";

export interface Hero3DObjectProps {
  className?: string;
}

interface ModuleNode {
  group: THREE.Group;
  basePos: THREE.Vector3;
  gridCoord: THREE.Vector3;
  edgeMat: THREE.LineBasicMaterial;
  phase: number;
}

export function Hero3DObject({ className = "" }: Hero3DObjectProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = usePrefersReducedMotion();
  const hasWebGL = useWebGLSupport();

  useEffect(() => {
    const container = containerRef.current;
    if (!container || !hasWebGL) return;

    let animationFrameId: number;
    let isVisible = true;
    let isPageVisible = !document.hidden;

    const getViewportConfig = (w: number, h: number) => {
      const aspect = w / Math.max(h, 1);
      // Scale camera distance dynamically if container is narrow so the 3x3x3 matrix never clips
      const aspectBoost = aspect < 1 ? (1 / aspect) * 0.55 : 0;
      if (w < 640) {
        return { cameraZ: 5.4 + aspectBoost, offsetX: 0, offsetY: 0, baseScale: 1.0 };
      }
      return { cameraZ: 5.2 + aspectBoost, offsetX: 0, offsetY: 0, baseScale: 1.08 };
    };

    const width = container.clientWidth || 480;
    const height = container.clientHeight || 480;
    let vpConfig = getViewportConfig(width, height);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 100);
    camera.position.set(0, 0, vpConfig.cameraZ);

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: true,
        powerPreference: "high-performance",
      });
    } catch {
      return;
    }

    renderer.setClearColor(0x000000, 0);
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;

    const canvas = renderer.domElement;
    canvas.style.width = "100%";
    canvas.style.height = "100%";
    canvas.style.display = "block";
    canvas.style.cursor = "grab";
    canvas.style.touchAction = "pan-y";
    container.appendChild(canvas);

    // Custom smoked-glass shader for modular compute blocks
    const glassVertexShader = /* glsl */ `
      varying vec3 vNormal;
      varying vec3 vViewPosition;
      varying vec3 vWorldPosition;

      void main() {
        vNormal = normalize(normalMatrix * normal);
        vec4 worldPos = modelMatrix * vec4(position, 1.0);
        vWorldPosition = worldPos.xyz;
        vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
        vViewPosition = -mvPosition.xyz;
        gl_Position = projectionMatrix * mvPosition;
      }
    `;

    const glassFragmentShader = /* glsl */ `
      uniform vec3 uKeyLightPos;
      uniform float uIsCore;

      varying vec3 vNormal;
      varying vec3 vViewPosition;
      varying vec3 vWorldPosition;

      void main() {
        vec3 N = normalize(vNormal);
        vec3 V = normalize(vViewPosition);
        vec3 L = normalize(uKeyLightPos - vWorldPosition);
        vec3 H = normalize(L + V);

        float NdotL = max(dot(N, L), 0.0);
        float fresnel = pow(1.0 - max(dot(N, V), 0.0), 2.2);
        float spec = pow(max(dot(N, H), 0.0), 40.0) * 0.85;

        vec3 baseColor = uIsCore > 0.5
          ? vec3(0.22, 0.23, 0.26)
          : vec3(0.03, 0.03, 0.04);
        vec3 rimColor = uIsCore > 0.5
          ? vec3(0.95, 0.96, 1.0)
          : vec3(0.62, 0.64, 0.68);

        vec3 color = mix(baseColor, rimColor, fresnel * 0.72 + NdotL * 0.16);
        color += vec3(0.96) * spec;

        float alpha = uIsCore > 0.5
          ? clamp(0.68 + fresnel * 0.3, 0.0, 0.96)
          : clamp(0.22 + fresnel * 0.55 + spec * 0.3, 0.0, 0.88);

        gl_FragColor = vec4(clamp(color, 0.0, 1.0), alpha);
      }
    `;

    const sharedUniforms = {
      uKeyLightPos: { value: new THREE.Vector3(4.5, 5.0, 5.5) },
    };

    const outerMat = new THREE.ShaderMaterial({
      uniforms: {
        ...sharedUniforms,
        uIsCore: { value: 0.0 },
      },
      vertexShader: glassVertexShader,
      fragmentShader: glassFragmentShader,
      transparent: true,
      depthWrite: false,
    });

    const coreMat = new THREE.ShaderMaterial({
      uniforms: {
        ...sharedUniforms,
        uIsCore: { value: 1.0 },
      },
      vertexShader: glassVertexShader,
      fragmentShader: glassFragmentShader,
      transparent: true,
      depthWrite: false,
    });

    const rootGroup = new THREE.Group();
    rootGroup.position.set(vpConfig.offsetX, vpConfig.offsetY, 0);
    rootGroup.scale.setScalar(vpConfig.baseScale);
    rootGroup.rotation.set(0.45, -0.65, 0.1);
    scene.add(rootGroup);

    // 3x3x3 Kinetic Compute Matrix (27 architectural software/AI modules)
    const boxSize = 0.42;
    const spacing = 0.54;
    const boxGeo = new THREE.BoxGeometry(boxSize, boxSize, boxSize);
    const edgesGeo = new THREE.EdgesGeometry(boxGeo);
    const modules: ModuleNode[] = [];

    for (let x = -1; x <= 1; x++) {
      for (let y = -1; y <= 1; y++) {
        for (let z = -1; z <= 1; z++) {
          const isCenterCore = x === 0 && y === 0 && z === 0;
          const nodeGroup = new THREE.Group();
          const basePos = new THREE.Vector3(
            x * spacing,
            y * spacing,
            z * spacing
          );
          nodeGroup.position.copy(basePos);

          const mesh = new THREE.Mesh(
            boxGeo,
            isCenterCore ? coreMat : outerMat
          );
          nodeGroup.add(mesh);

          const edgeMat = new THREE.LineBasicMaterial({
            color: isCenterCore ? 0xffffff : 0xd4d4d8,
            transparent: true,
            opacity: isCenterCore ? 0.85 : 0.28,
          });
          const edges = new THREE.LineSegments(edgesGeo, edgeMat);
          nodeGroup.add(edges);

          rootGroup.add(nodeGroup);

          modules.push({
            group: nodeGroup,
            basePos,
            gridCoord: new THREE.Vector3(x, y, z),
            edgeMat,
            phase: (x + 1) * 0.7 + (y + 1) * 1.1 + (z + 1) * 0.9,
          });
        }
      }
    }

    // Drag-to-orbit + cursor tilt state
    let isDragging = false;
    let prevX = 0;
    let prevY = 0;
    let dragRotX = 0;
    let dragRotY = 0;
    let targetDragRotX = 0;
    let targetDragRotY = 0;

    let targetMouseX = 0;
    let targetMouseY = 0;
    let smoothMouseX = 0;
    let smoothMouseY = 0;

    const handlePointerDown = (e: PointerEvent) => {
      isDragging = true;
      prevX = e.clientX;
      prevY = e.clientY;
      canvas.style.cursor = "grabbing";
      canvas.setPointerCapture?.(e.pointerId);
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (isDragging) {
        const dx = e.clientX - prevX;
        const dy = e.clientY - prevY;
        targetDragRotY += dx * 0.008;
        targetDragRotX += dy * 0.008;
        prevX = e.clientX;
        prevY = e.clientY;
      }

      if (!prefersReducedMotion) {
        targetMouseX = (e.clientX / window.innerWidth) * 2 - 1;
        targetMouseY = -((e.clientY / window.innerHeight) * 2 - 1);
      }
    };

    const handlePointerUp = (e: PointerEvent) => {
      if (!isDragging) return;
      isDragging = false;
      canvas.style.cursor = "grab";
      canvas.releasePointerCapture?.(e.pointerId);
    };

    const handleDoubleClick = (e: MouseEvent) => {
      e.preventDefault();
    };

    canvas.addEventListener("pointerdown", handlePointerDown);
    canvas.addEventListener("dblclick", handleDoubleClick);
    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("pointerup", handlePointerUp);
    window.addEventListener("pointercancel", handlePointerUp);

    const handleResize = () => {
      if (!container) return;
      const newWidth = container.clientWidth || 480;
      const newHeight = container.clientHeight || 480;
      if (newWidth === 0 || newHeight === 0) return;

      vpConfig = getViewportConfig(newWidth, newHeight);
      camera.aspect = newWidth / newHeight;
      camera.position.z = vpConfig.cameraZ;
      camera.updateProjectionMatrix();
      renderer.setSize(newWidth, newHeight);
    };

    window.addEventListener("resize", handleResize);

    const observer = new IntersectionObserver(([entry]) => {
      isVisible = entry.isIntersecting;
    });
    observer.observe(container);

    const handleVisibilityChange = () => {
      isPageVisible = !document.hidden;
    };
    document.addEventListener("visibilitychange", handleVisibilityChange);

    const clock = new THREE.Clock();
    let smoothPointerMag = 0;

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      if (!isVisible || !isPageVisible) return;

      const elapsed = clock.getElapsedTime();

      dragRotX += (targetDragRotX - dragRotX) * 0.08;
      dragRotY += (targetDragRotY - dragRotY) * 0.08;

      if (!prefersReducedMotion) {
        smoothMouseX += (targetMouseX - smoothMouseX) * 0.05;
        smoothMouseY += (targetMouseY - smoothMouseY) * 0.05;

        sharedUniforms.uKeyLightPos.value.x = 4.5 + smoothMouseX * 3.0;
        sharedUniforms.uKeyLightPos.value.y = 5.0 + smoothMouseY * 3.0;

        const scrollProgress = Math.min(
          window.scrollY / Math.max(window.innerHeight, 1),
          1
        );

        rootGroup.position.x = vpConfig.offsetX;
        rootGroup.position.y =
          vpConfig.offsetY +
          Math.sin(elapsed * 0.7) * 0.05 -
          scrollProgress * 0.4;
        rootGroup.position.z = -scrollProgress * 1.2;

        rootGroup.scale.setScalar(
          vpConfig.baseScale * (1 - scrollProgress * 0.12)
        );

        rootGroup.rotation.y =
          -0.65 + elapsed * 0.14 + smoothMouseX * 0.32 + dragRotY;
        rootGroup.rotation.x =
          0.45 +
          Math.sin(elapsed * 0.35) * 0.08 +
          smoothMouseY * 0.22 +
          dragRotX;

        // Modular computational breathing & smooth cursor-reactive expansion
        const targetPointerMag = Math.min(
          Math.hypot(smoothMouseX, smoothMouseY) * 0.08,
          0.1
        );
        smoothPointerMag += (targetPointerMag - smoothPointerMag) * 0.06;

        for (let i = 0; i < modules.length; i++) {
          const mod = modules[i];
          const wave = Math.sin(elapsed * 1.15 + mod.phase) * 0.045;
          const expand = 1.0 + wave + smoothPointerMag;

          mod.group.position.set(
            mod.basePos.x * expand,
            mod.basePos.y * expand,
            mod.basePos.z * expand
          );

          const isCenter =
            mod.gridCoord.x === 0 &&
            mod.gridCoord.y === 0 &&
            mod.gridCoord.z === 0;
          if (!isCenter) {
            const pulse = 0.5 + 0.5 * Math.sin(elapsed * 1.4 + mod.phase);
            mod.edgeMat.opacity = 0.16 + pulse * 0.24;
          }
        }
      } else {
        rootGroup.rotation.y = -0.65 + dragRotY;
        rootGroup.rotation.x = 0.45 + dragRotX;
      }

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(animationFrameId);
      observer.disconnect();
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      canvas.removeEventListener("pointerdown", handlePointerDown);
      canvas.removeEventListener("dblclick", handleDoubleClick);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerup", handlePointerUp);
      window.removeEventListener("pointercancel", handlePointerUp);
      window.removeEventListener("resize", handleResize);

      boxGeo.dispose();
      edgesGeo.dispose();
      outerMat.dispose();
      coreMat.dispose();
      for (let i = 0; i < modules.length; i++) {
        modules[i].edgeMat.dispose();
      }
      renderer.dispose();

      if (container.contains(canvas)) {
        container.removeChild(canvas);
      }
    };
  }, [prefersReducedMotion, hasWebGL]);

  if (!hasWebGL) {
    return null;
  }

  return (
    <div
      ref={containerRef}
      className={`select-none ${className}`}
      aria-hidden="true"
    />
  );
}

export default Hero3DObject;
