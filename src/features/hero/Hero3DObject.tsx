"use client";

import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

export interface Hero3DObjectProps {
  className?: string;
}

export function Hero3DObject({ className = "" }: Hero3DObjectProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = usePrefersReducedMotion();
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let animationFrameId: number;
    let isVisible = true;

    // --- 1. Scene, Camera, Renderer ---
    const width = container.clientWidth || 360;
    const height = container.clientHeight || 360;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.set(0, 0, 7.5);

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: "high-performance",
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;

    const canvas = renderer.domElement;
    canvas.style.width = "100%";
    canvas.style.height = "100%";
    canvas.style.display = "block";
    canvas.style.outline = "none";
    canvas.style.cursor = "grab";
    container.appendChild(canvas);

    // --- 2. Monochromatic Lighting Rig (Matches Neutral Graphite & Silver Background) ---
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.95);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xffffff, 4.2);
    keyLight.position.set(5, 6, 6);
    scene.add(keyLight);

    // Silver / Platinum Rim Light 1 (Matches fluid light crests)
    const rimLightSilver = new THREE.PointLight(0xf4f4f5, 3.8, 15);
    rimLightSilver.position.set(-4, 3, -2);
    scene.add(rimLightSilver);

    // Graphite / Platinum Rim Light 2
    const rimLightGraphite = new THREE.PointLight(0xa1a1aa, 2.8, 15);
    rimLightGraphite.position.set(4, -4, -2);
    scene.add(rimLightGraphite);

    // Subtle Core Fill Light
    const coreFillLight = new THREE.PointLight(0xffffff, 2.0, 10);
    coreFillLight.position.set(0, -2, 4);
    scene.add(coreFillLight);

    // --- 3. 3D Core Hierarchy (Scaled & Proportioned) ---
    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    // A. Outer Geometric Icosahedron Shell (Smoky Dark Glass / Chrome Specular Facets)
    const outerGeometry = new THREE.IcosahedronGeometry(1.35, 1);
    const outerMaterial = new THREE.MeshPhysicalMaterial({
      color: 0x141416,
      roughness: 0.08,
      metalness: 0.15,
      transmission: 0.88,
      ior: 1.55,
      thickness: 1.3,
      clearcoat: 1.0,
      clearcoatRoughness: 0.08,
      specularIntensity: 1.0,
      specularColor: 0xffffff,
      transparent: true,
      opacity: 0.88,
      flatShading: true,
    });
    const outerMesh = new THREE.Mesh(outerGeometry, outerMaterial);
    rootGroup.add(outerMesh);

    // B. Outer Crystalline Wireframe Cage (Crisp Platinum Silver)
    const wireframeGeo = new THREE.WireframeGeometry(outerGeometry);
    const wireframeMat = new THREE.LineBasicMaterial({
      color: 0xd4d4d8,
      transparent: true,
      opacity: 0.22,
      linewidth: 1,
    });
    const wireframeLines = new THREE.LineSegments(wireframeGeo, wireframeMat);
    rootGroup.add(wireframeLines);

    // C. Inner Monochromatic Core (High-tech Obsidian Octahedron)
    const innerGeometry = new THREE.OctahedronGeometry(0.68, 0);
    const innerMaterial = new THREE.MeshStandardMaterial({
      color: 0x09090b,
      emissive: 0x3f3f46,
      emissiveIntensity: 0.5,
      roughness: 0.2,
      metalness: 0.92,
      flatShading: true,
    });
    const innerMesh = new THREE.Mesh(innerGeometry, innerMaterial);
    rootGroup.add(innerMesh);

    // Inner Core Wireframe
    const innerWireframeGeo = new THREE.WireframeGeometry(innerGeometry);
    const innerWireframeMat = new THREE.LineBasicMaterial({
      color: 0xe4e4e7,
      transparent: true,
      opacity: 0.55,
    });
    const innerWireframeLines = new THREE.LineSegments(innerWireframeGeo, innerWireframeMat);
    innerMesh.add(innerWireframeLines);

    // D. Orbital Gyroscope Rings (Brushed Titanium & Silver)
    const ringGroup = new THREE.Group();
    rootGroup.add(ringGroup);

    const ringGeometry1 = new THREE.TorusGeometry(1.85, 0.012, 16, 120);
    const ringMaterial1 = new THREE.MeshStandardMaterial({
      color: 0xa1a1aa,
      emissive: 0x27272a,
      emissiveIntensity: 0.2,
      metalness: 0.95,
      roughness: 0.15,
    });
    const ring1 = new THREE.Mesh(ringGeometry1, ringMaterial1);
    ring1.rotation.x = Math.PI / 3;
    ringGroup.add(ring1);

    const ringGeometry2 = new THREE.TorusGeometry(2.05, 0.01, 16, 120);
    const ringMaterial2 = new THREE.MeshStandardMaterial({
      color: 0x71717a,
      emissive: 0x18181b,
      emissiveIntensity: 0.15,
      metalness: 0.95,
      roughness: 0.22,
    });
    const ring2 = new THREE.Mesh(ringGeometry2, ringMaterial2);
    ring2.rotation.y = Math.PI / 4;
    ring2.rotation.x = -Math.PI / 5;
    ringGroup.add(ring2);

    // E. Floating Cloud of Silver Starlight Particles
    const particleCount = 70;
    const particlePositions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      const radius = 1.7 + Math.random() * 0.9;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(Math.random() * 2 - 1);

      particlePositions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      particlePositions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      particlePositions[i * 3 + 2] = radius * Math.cos(phi);
    }

    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute("position", new THREE.BufferAttribute(particlePositions, 3));
    const particleMat = new THREE.PointsMaterial({
      color: 0xf4f4f5,
      size: 0.035,
      transparent: true,
      opacity: 0.6,
      blending: THREE.AdditiveBlending,
    });
    const particlePoints = new THREE.Points(particleGeo, particleMat);
    rootGroup.add(particlePoints);

    // F. Realistic Soft Contact Shadow (Floats directly beneath the core in 3D space)
    const shadowCanvas = document.createElement("canvas");
    shadowCanvas.width = 128;
    shadowCanvas.height = 128;
    const shadowCtx = shadowCanvas.getContext("2d");
    if (shadowCtx) {
      const gradient = shadowCtx.createRadialGradient(64, 64, 0, 64, 64, 64);
      gradient.addColorStop(0, "rgba(0, 0, 0, 0.85)");
      gradient.addColorStop(0.35, "rgba(0, 0, 0, 0.45)");
      gradient.addColorStop(0.7, "rgba(0, 0, 0, 0.12)");
      gradient.addColorStop(1, "rgba(0, 0, 0, 0)");
      shadowCtx.fillStyle = gradient;
      shadowCtx.fillRect(0, 0, 128, 128);
    }
    const shadowTexture = new THREE.CanvasTexture(shadowCanvas);
    const shadowGeo = new THREE.PlaneGeometry(3.8, 3.8);
    const shadowMat = new THREE.MeshBasicMaterial({
      map: shadowTexture,
      transparent: true,
      opacity: 0.65,
      depthWrite: false,
    });
    const shadowMesh = new THREE.Mesh(shadowGeo, shadowMat);
    shadowMesh.rotation.x = -Math.PI / 2;
    shadowMesh.position.y = -2.15;
    scene.add(shadowMesh);

    // --- 4. Interactive Cursor / Drag State ---
    let targetRotationX = 0;
    let targetRotationY = 0;
    let isDragging = false;
    let previousMouseX = 0;
    let previousMouseY = 0;

    const handlePointerDown = (e: MouseEvent | TouchEvent) => {
      isDragging = true;
      canvas.style.cursor = "grabbing";
      const clientX = "touches" in e ? e.touches[0].clientX : e.clientX;
      const clientY = "touches" in e ? e.touches[0].clientY : e.clientY;
      previousMouseX = clientX;
      previousMouseY = clientY;
    };

    const handlePointerMove = (e: MouseEvent | TouchEvent) => {
      const clientX = "touches" in e ? e.touches[0].clientX : e.clientX;
      const clientY = "touches" in e ? e.touches[0].clientY : e.clientY;

      if (isDragging) {
        const deltaX = clientX - previousMouseX;
        const deltaY = clientY - previousMouseY;

        targetRotationY += deltaX * 0.008;
        targetRotationX += deltaY * 0.008;

        previousMouseX = clientX;
        previousMouseY = clientY;
      } else {
        // Parallax cursor tracking
        const rect = container.getBoundingClientRect();
        const normX = ((clientX - rect.left) / rect.width) * 2 - 1;
        const normY = -(((clientY - rect.top) / rect.height) * 2 - 1);

        targetRotationY = normX * 0.45;
        targetRotationX = -normY * 0.35;
      }
    };

    const handlePointerUp = () => {
      isDragging = false;
      canvas.style.cursor = "grab";
    };

    window.addEventListener("mousemove", handlePointerMove);
    window.addEventListener("mouseup", handlePointerUp);
    canvas.addEventListener("mousedown", handlePointerDown);
    canvas.addEventListener("touchstart", handlePointerDown, { passive: true });
    window.addEventListener("touchmove", handlePointerMove, { passive: true });
    window.addEventListener("touchend", handlePointerUp);

    // --- 5. Resize & Visibility Management ---
    const handleResize = () => {
      if (!container) return;
      const newWidth = container.clientWidth;
      const newHeight = container.clientHeight;
      if (newWidth === 0 || newHeight === 0) return;

      camera.aspect = newWidth / newHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(newWidth, newHeight);
    };

    window.addEventListener("resize", handleResize);

    const observer = new IntersectionObserver(([entry]) => {
      isVisible = entry.isIntersecting;
    });
    observer.observe(container);

    // --- 6. Animation Loop ---
    const clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      if (!isVisible) return;

      const delta = clock.getDelta();
      const elapsedTime = clock.getElapsedTime();

      // Motion-safe rotations
      if (!prefersReducedMotion) {
        // Idle gentle rotation
        outerMesh.rotation.y += delta * 0.22;
        outerMesh.rotation.x += delta * 0.12;
        wireframeLines.rotation.copy(outerMesh.rotation);

        // Counter-rotation of inner core
        innerMesh.rotation.y -= delta * 0.45;
        innerMesh.rotation.z += delta * 0.25;

        // Gyro rings rotation
        ring1.rotation.z += delta * 0.3;
        ring2.rotation.x += delta * 0.25;

        // Particle cloud gentle sway
        particlePoints.rotation.y += delta * 0.08;

        // Subtle floating levitation
        rootGroup.position.y = Math.sin(elapsedTime * 1.5) * 0.1;

        // Dynamic contact shadow responds to height
        const levitationY = rootGroup.position.y;
        shadowMesh.scale.set(1 - levitationY * 0.3, 1 - levitationY * 0.3, 1);
        shadowMat.opacity = Math.max(0.35, 0.65 - levitationY * 0.3);
      }

      // Smooth damping towards cursor target
      rootGroup.rotation.y += (targetRotationY - rootGroup.rotation.y) * 0.06;
      rootGroup.rotation.x += (targetRotationX - rootGroup.rotation.x) * 0.06;

      renderer.render(scene, camera);
    };

    animate();

    // --- 7. Cleanup on Unmount ---
    return () => {
      cancelAnimationFrame(animationFrameId);
      observer.disconnect();

      window.removeEventListener("mousemove", handlePointerMove);
      window.removeEventListener("mouseup", handlePointerUp);
      canvas.removeEventListener("mousedown", handlePointerDown);
      canvas.removeEventListener("touchstart", handlePointerDown);
      window.removeEventListener("touchmove", handlePointerMove);
      window.removeEventListener("touchend", handlePointerUp);
      window.removeEventListener("resize", handleResize);

      // Dispose Geometries & Materials
      outerGeometry.dispose();
      outerMaterial.dispose();
      wireframeGeo.dispose();
      wireframeMat.dispose();
      innerGeometry.dispose();
      innerMaterial.dispose();
      innerWireframeGeo.dispose();
      innerWireframeMat.dispose();
      ringGeometry1.dispose();
      ringMaterial1.dispose();
      ringGeometry2.dispose();
      ringMaterial2.dispose();
      particleGeo.dispose();
      particleMat.dispose();
      shadowGeo.dispose();
      shadowMat.dispose();
      shadowTexture.dispose();
      renderer.dispose();

      if (container.contains(canvas)) {
        container.removeChild(canvas);
      }
    };
  }, [prefersReducedMotion]);

  return (
    <div
      ref={containerRef}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={`relative w-full h-full flex items-center justify-center select-none ${className}`}
      aria-label="Interactive 3D Algorithmic Core"
      role="img"
    >
      {/* 1. Grounding Contact Shadow (Deep ambient shadow anchoring the floating object) */}
      <div
        className={`absolute bottom-6 sm:bottom-8 w-44 sm:w-56 h-8 sm:h-10 rounded-full bg-black/85 blur-xl pointer-events-none transition-all duration-700 ${
          isHovered ? "opacity-95 scale-110" : "opacity-75 scale-100"
        }`}
        aria-hidden="true"
      />

      {/* 2. Soft Backlit Halo (Matches the silvery crests of the background smoke) */}
      <div
        className={`absolute w-64 h-64 sm:w-72 sm:h-72 rounded-full bg-gradient-to-tr from-white/[0.08] via-zinc-400/[0.03] to-transparent blur-3xl pointer-events-none transition-all duration-700 ${
          isHovered ? "opacity-100 scale-105" : "opacity-50 scale-100"
        }`}
        aria-hidden="true"
      />

      {/* 3. Subtle Refractive Caustic Glow (Light passing through crystalline glass onto backdrop) */}
      <div
        className="absolute w-32 h-32 rounded-full bg-white/[0.035] blur-2xl pointer-events-none mix-blend-screen"
        aria-hidden="true"
      />
    </div>
  );
}

export default Hero3DObject;
