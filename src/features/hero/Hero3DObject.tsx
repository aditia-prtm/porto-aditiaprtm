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
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(0, 0, 7.2);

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

    // --- 2. Custom Grain Shaders (Matches Background Noise & Texture 1:1) ---
    // Vertex Shader
    const vertexShader = /* glsl */ `
      varying vec3 vNormal;
      varying vec3 vViewPosition;
      varying vec3 vWorldPosition;
      varying vec2 vUv;

      void main() {
        vUv = uv;
        vNormal = normalize(normalMatrix * normal);
        vec4 worldPosition = modelMatrix * vec4(position, 1.0);
        vWorldPosition = worldPosition.xyz;
        vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
        vViewPosition = -mvPosition.xyz;
        gl_Position = projectionMatrix * mvPosition;
      }
    `;

    // Fragment Shader for Main Core (Smoky satin gradient + screen-space analog grain)
    const grainCoreFragmentShader = /* glsl */ `
      uniform float uTime;
      uniform vec3 uLightPosition;
      uniform float uGrainIntensity;

      varying vec3 vNormal;
      varying vec3 vViewPosition;
      varying vec3 vWorldPosition;
      varying vec2 vUv;

      // Pseudo-random hash matching the hero noise algorithm
      float hash(vec2 p) {
        p = fract(p * vec2(123.34, 456.21));
        p += dot(p, p + 45.32);
        return fract(p.x * p.y);
      }

      void main() {
        // Compute flat face normal for crisp faceted geometry
        vec3 fdx = dFdx(vWorldPosition);
        vec3 fdy = dFdy(vWorldPosition);
        vec3 faceNormal = normalize(cross(fdx, fdy));

        // Blend between smooth normal and face normal for a tactile crystalline look
        vec3 normal = normalize(mix(vNormal, faceNormal, 0.72));
        vec3 viewDir = normalize(vViewPosition);

        // Lighting vectors
        vec3 lightDir = normalize(uLightPosition - vWorldPosition);
        vec3 halfVector = normalize(lightDir + viewDir);

        // Diffuse & Specular (velvety soft roll-off)
        float NdotL = max(dot(normal, lightDir), 0.0);
        float diffuse = smoothstep(-0.15, 0.85, NdotL);

        float NdotH = max(dot(normal, halfVector), 0.0);
        float specular = pow(NdotH, 28.0) * 1.1;

        // Rim / Fresnel lighting (echoes the silvery crests of the background smoke)
        float fresnel = pow(1.0 - max(dot(normal, viewDir), 0.0), 2.2);

        // Color palette directly sampled from hero background:
        vec3 cBase = vec3(0.04, 0.04, 0.045);        // #0a0a0b deep neutral black
        vec3 cMid = vec3(0.18, 0.18, 0.20);          // #2e2e33 neutral graphite
        vec3 cSilver = vec3(0.55, 0.55, 0.58);       // #8c8c94 soft silver smoke
        vec3 cHighlight = vec3(0.96, 0.96, 0.98);    // #f5f5f7 luminous crest

        // Base shading
        vec3 color = mix(cBase, cMid, diffuse * 0.75 + 0.12);
        color = mix(color, cSilver, fresnel * 0.55);
        color += cHighlight * specular;

        // --- VISIBLE ANALOG FILM GRAIN TEXTURE ---
        // Stippled noise in screen coordinates with subtle temporal jitter
        float timeJitter = floor(uTime * 14.0) * 0.05;
        vec2 grainCoord = gl_FragCoord.xy + vec2(
          sin(timeJitter * 13.0) * 45.0,
          cos(timeJitter * 17.0) * 45.0
        );
        float n = hash(grainCoord);
        float grain = (n - 0.5) * uGrainIntensity;

        // Modulate grain by brightness (more pronounced in mid-tones, like real film/smoke texture)
        float lum = dot(color, vec3(0.299, 0.587, 0.114));
        float grainMask = smoothstep(0.01, 0.35, lum) * (1.0 - smoothstep(0.75, 1.0, lum));
        color += vec3(grain * (0.7 + 0.5 * grainMask));

        gl_FragColor = vec4(clamp(color, 0.0, 1.0), 0.98);
      }
    `;

    // Fragment Shader for Rings (Brushed titanium with grain)
    const grainRingFragmentShader = /* glsl */ `
      uniform float uTime;
      uniform vec3 uLightPosition;
      uniform float uGrainIntensity;

      varying vec3 vNormal;
      varying vec3 vViewPosition;
      varying vec3 vWorldPosition;

      float hash(vec2 p) {
        p = fract(p * vec2(123.34, 456.21));
        p += dot(p, p + 45.32);
        return fract(p.x * p.y);
      }

      void main() {
        vec3 normal = normalize(vNormal);
        vec3 viewDir = normalize(vViewPosition);
        vec3 lightDir = normalize(uLightPosition - vWorldPosition);
        vec3 halfVector = normalize(lightDir + viewDir);

        float NdotL = max(dot(normal, lightDir), 0.0);
        float fresnel = pow(1.0 - max(dot(normal, viewDir), 0.0), 2.0);
        float NdotH = max(dot(normal, halfVector), 0.0);
        float specular = pow(NdotH, 20.0) * 0.8;

        vec3 color = mix(vec3(0.08, 0.08, 0.09), vec3(0.50, 0.50, 0.52), NdotL * 0.6 + fresnel * 0.4);
        color += vec3(0.95) * specular;

        float timeJitter = floor(uTime * 14.0) * 0.05;
        vec2 grainCoord = gl_FragCoord.xy + vec2(
          sin(timeJitter * 11.0) * 40.0,
          cos(timeJitter * 19.0) * 40.0
        );
        float grain = (hash(grainCoord) - 0.5) * uGrainIntensity;
        color += vec3(grain);

        gl_FragColor = vec4(clamp(color, 0.0, 1.0), 0.85);
      }
    `;

    // --- 3. 3D Hierarchy ---
    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    // Uniforms
    const coreUniforms = {
      uTime: { value: 0 },
      uLightPosition: { value: new THREE.Vector3(4, 5, 5) },
      uGrainIntensity: { value: 0.17 }, // Prominent, tangible grain
    };

    const ringUniforms = {
      uTime: { value: 0 },
      uLightPosition: { value: new THREE.Vector3(4, 5, 5) },
      uGrainIntensity: { value: 0.14 },
    };

    // A. Main Faceted Crystal Core with Grain Shader
    const coreGeometry = new THREE.IcosahedronGeometry(1.35, 1);
    const coreMaterial = new THREE.ShaderMaterial({
      uniforms: coreUniforms,
      vertexShader,
      fragmentShader: grainCoreFragmentShader,
      transparent: true,
    });
    const coreMesh = new THREE.Mesh(coreGeometry, coreMaterial);
    rootGroup.add(coreMesh);

    // B. Crisp Silver Wireframe Lines
    const wireframeGeo = new THREE.WireframeGeometry(coreGeometry);
    const wireframeMat = new THREE.LineBasicMaterial({
      color: 0xd4d4d8,
      transparent: true,
      opacity: 0.25,
      linewidth: 1,
    });
    const wireframeLines = new THREE.LineSegments(wireframeGeo, wireframeMat);
    rootGroup.add(wireframeLines);

    // C. Inner Mini Core (Subtle glowing node)
    const innerGeometry = new THREE.OctahedronGeometry(0.65, 0);
    const innerMaterial = new THREE.MeshStandardMaterial({
      color: 0x09090b,
      emissive: 0x52525b,
      emissiveIntensity: 0.4,
      roughness: 0.25,
      metalness: 0.9,
      flatShading: true,
    });
    const innerMesh = new THREE.Mesh(innerGeometry, innerMaterial);
    rootGroup.add(innerMesh);

    const innerWireframeGeo = new THREE.WireframeGeometry(innerGeometry);
    const innerWireframeMat = new THREE.LineBasicMaterial({
      color: 0xe4e4e7,
      transparent: true,
      opacity: 0.45,
    });
    const innerWireframeLines = new THREE.LineSegments(innerWireframeGeo, innerWireframeMat);
    innerMesh.add(innerWireframeLines);

    // D. Orbital Gyroscope Rings with Grain Shader
    const ringGroup = new THREE.Group();
    rootGroup.add(ringGroup);

    const ringMaterial = new THREE.ShaderMaterial({
      uniforms: ringUniforms,
      vertexShader,
      fragmentShader: grainRingFragmentShader,
      transparent: true,
    });

    const ringGeo1 = new THREE.TorusGeometry(1.85, 0.014, 16, 120);
    const ring1 = new THREE.Mesh(ringGeo1, ringMaterial);
    ring1.rotation.x = Math.PI / 3;
    ringGroup.add(ring1);

    const ringGeo2 = new THREE.TorusGeometry(2.08, 0.012, 16, 120);
    const ring2 = new THREE.Mesh(ringGeo2, ringMaterial);
    ring2.rotation.y = Math.PI / 4;
    ring2.rotation.x = -Math.PI / 5;
    ringGroup.add(ring2);

    // E. Floating Stardust Particles
    const particleCount = 60;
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
      size: 0.032,
      transparent: true,
      opacity: 0.55,
      blending: THREE.AdditiveBlending,
    });
    const particlePoints = new THREE.Points(particleGeo, particleMat);
    rootGroup.add(particlePoints);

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
        const rect = container.getBoundingClientRect();
        const normX = ((clientX - rect.left) / rect.width) * 2 - 1;
        const normY = -(((clientY - rect.top) / rect.height) * 2 - 1);

        targetRotationY = normX * 0.42;
        targetRotationX = -normY * 0.32;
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

      // Update shader uniforms
      coreUniforms.uTime.value = elapsedTime;
      ringUniforms.uTime.value = elapsedTime;

      if (!prefersReducedMotion) {
        // Idle gentle rotation
        coreMesh.rotation.y += delta * 0.2;
        coreMesh.rotation.x += delta * 0.1;
        wireframeLines.rotation.copy(coreMesh.rotation);

        innerMesh.rotation.y -= delta * 0.4;
        innerMesh.rotation.z += delta * 0.22;

        ring1.rotation.z += delta * 0.28;
        ring2.rotation.x += delta * 0.22;

        particlePoints.rotation.y += delta * 0.06;

        // Floating levitation
        rootGroup.position.y = Math.sin(elapsedTime * 1.4) * 0.1;
      }

      // Smooth damping towards cursor target
      rootGroup.rotation.y += (targetRotationY - rootGroup.rotation.y) * 0.06;
      rootGroup.rotation.x += (targetRotationX - rootGroup.rotation.x) * 0.06;

      renderer.render(scene, camera);
    };

    animate();

    // --- 7. Cleanup ---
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

      coreGeometry.dispose();
      coreMaterial.dispose();
      wireframeGeo.dispose();
      wireframeMat.dispose();
      innerGeometry.dispose();
      innerMaterial.dispose();
      innerWireframeGeo.dispose();
      innerWireframeMat.dispose();
      ringGeo1.dispose();
      ringGeo2.dispose();
      ringMaterial.dispose();
      particleGeo.dispose();
      particleMat.dispose();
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
      aria-label="Interactive 3D Textured Core"
      role="img"
    >
      {/* 1. Soft Smoky Backlit Halo */}
      <div
        className={`absolute w-64 h-64 sm:w-72 sm:h-72 rounded-full bg-gradient-to-tr from-white/[0.08] via-zinc-400/[0.03] to-transparent blur-3xl pointer-events-none transition-all duration-700 ${
          isHovered ? "opacity-100 scale-105" : "opacity-50 scale-100"
        }`}
        aria-hidden="true"
      />

      {/* 2. Subtle Caustic Glow */}
      <div
        className="absolute w-36 h-36 rounded-full bg-white/[0.04] blur-2xl pointer-events-none mix-blend-screen"
        aria-hidden="true"
      />
    </div>
  );
}

export default Hero3DObject;
