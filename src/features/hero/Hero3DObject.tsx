"use client";

import React, { useEffect, useRef } from "react";
import * as THREE from "three";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { useWebGLSupport } from "@/hooks/useWebGLSupport";

export interface Hero3DObjectProps {
  className?: string;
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

    const getViewportConfig = (w: number) => {
      if (w < 640) {
        return { cameraZ: 6.4, offsetX: 0, offsetY: 0.9, baseScale: 0.72 };
      }
      if (w < 1024) {
        return { cameraZ: 5.6, offsetX: 1.0, offsetY: 0.1, baseScale: 0.88 };
      }
      return { cameraZ: 5.2, offsetX: 1.35, offsetY: 0.0, baseScale: 1.02 };
    };

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;
    let vpConfig = getViewportConfig(width);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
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
    canvas.style.pointerEvents = "none";
    container.appendChild(canvas);

    // Vertex Shader: 3D Simplex Noise liquid-metal displacement + recomputed normals
    const vertexShader = /* glsl */ `
      uniform float uTime;
      uniform float uMotionScale;
      uniform vec2 uMouse;

      varying vec3 vNormal;
      varying vec3 vViewPosition;
      varying vec3 vWorldPosition;

      // Ashima 3D Simplex Noise
      vec4 permute(vec4 x){return mod(((x*34.0)+1.0)*x, 289.0);}
      vec4 taylorInvSqrt(vec4 r){return 1.79284291400159 - 0.85373472095314 * r;}

      float snoise(vec3 v){
        const vec2  C = vec2(1.0/6.0, 1.0/3.0);
        const vec4  D = vec4(0.0, 0.5, 1.0, 2.0);
        vec3 i  = floor(v + dot(v, C.yyy));
        vec3 x0 = v - i + dot(i, C.xxx);
        vec3 g = step(x0.yzx, x0.xyz);
        vec3 l = 1.0 - g;
        vec3 i1 = min(g.xyz, l.zxy);
        vec3 i2 = max(g.xyz, l.zxy);
        vec3 x1 = x0 - i1 + C.xxx;
        vec3 x2 = x0 - i2 + C.yyy;
        vec3 x3 = x0 - D.yyy;
        i = mod(i, 289.0);
        vec4 p = permute(permute(permute(
                  i.z + vec4(0.0, i1.z, i2.z, 1.0))
                + i.y + vec4(0.0, i1.y, i2.y, 1.0))
                + i.x + vec4(0.0, i1.x, i2.x, 1.0));
        float n_ = 1.0/7.0;
        vec3  ns = n_ * D.wyz - D.xzx;
        vec4 j = p - 49.0 * floor(p * ns.z * ns.z);
        vec4 x_ = floor(j * ns.z);
        vec4 y_ = floor(j - 7.0 * x_);
        vec4 x = x_ *ns.x + ns.yyyy;
        vec4 y = y_ *ns.x + ns.yyyy;
        vec4 h = 1.0 - abs(x) - abs(y);
        vec4 b0 = vec4(x.xy, y.xy);
        vec4 b1 = vec4(x.zw, y.zw);
        vec4 s0 = floor(b0)*2.0 + 1.0;
        vec4 s1 = floor(b1)*2.0 + 1.0;
        vec4 sh = -step(h, vec4(0.0));
        vec4 a0 = b0.xzyw + s0.xzyw*sh.xxyy;
        vec4 a1 = b1.xzyw + s1.xzyw*sh.zzww;
        vec3 p0 = vec3(a0.xy,h.x);
        vec3 p1 = vec3(a0.zw,h.y);
        vec3 p2 = vec3(a1.xy,h.z);
        vec3 p3 = vec3(a1.zw,h.w);
        vec4 norm = taylorInvSqrt(vec4(dot(p0,p0), dot(p1,p1), dot(p2,p2), dot(p3,p3)));
        p0 *= norm.x; p1 *= norm.y; p2 *= norm.z; p3 *= norm.w;
        vec4 m = max(0.6 - vec4(dot(x0,x0), dot(x1,x1), dot(x2,x2), dot(x3,x3)), 0.0);
        m = m * m;
        return 42.0 * dot(m*m, vec4(dot(p0,x0), dot(p1,x1), dot(p2,x2), dot(p3,x3)));
      }

      vec3 displacePoint(vec3 p, vec3 n) {
        float t = uTime * 0.28 * uMotionScale;
        float n1 = snoise(p * 1.15 + vec3(t, -t * 0.7, t * 0.5));
        float n2 = snoise(p * 2.35 - vec3(t * 0.6, t * 0.9, 0.0)) * 0.35;
        float mousePull = dot(normalize(p.xy + 0.001), uMouse) * 0.06 * uMotionScale;
        float disp = (n1 + n2) * 0.22 + mousePull;
        return p + n * disp;
      }

      void main() {
        vec3 p = position;
        vec3 n = normalize(normal);

        // Finite-difference tangent basis for accurate smooth displaced normals
        vec3 up = abs(n.y) < 0.99 ? vec3(0.0, 1.0, 0.0) : vec3(1.0, 0.0, 0.0);
        vec3 tangent = normalize(cross(up, n));
        vec3 bitangent = normalize(cross(n, tangent));

        float eps = 0.02;
        vec3 displaced = displacePoint(p, n);
        vec3 dx = displacePoint(p + tangent * eps, n) - displaced;
        vec3 dy = displacePoint(p + bitangent * eps, n) - displaced;
        vec3 displacedNormal = normalize(cross(dx, dy));

        vNormal = normalize(normalMatrix * displacedNormal);
        vec4 worldPosition = modelMatrix * vec4(displaced, 1.0);
        vWorldPosition = worldPosition.xyz;
        vec4 mvPosition = modelViewMatrix * vec4(displaced, 1.0);
        vViewPosition = -mvPosition.xyz;
        gl_Position = projectionMatrix * mvPosition;
      }
    `;

    // Fragment Shader: Studio softbox reflections on dark liquid obsidian
    const fragmentShader = /* glsl */ `
      uniform float uTime;
      uniform vec3 uKeyLightPos;

      varying vec3 vNormal;
      varying vec3 vViewPosition;
      varying vec3 vWorldPosition;

      float hash(vec2 p) {
        p = fract(p * vec2(123.34, 456.21));
        p += dot(p, p + 45.32);
        return fract(p.x * p.y);
      }

      void main() {
        vec3 N = normalize(vNormal);
        vec3 V = normalize(vViewPosition);
        vec3 R = reflect(-V, N);

        // Studio softbox environment approximation
        float topSoftbox = smoothstep(0.25, 0.85, R.y * 0.7 + R.x * 0.35);
        float sideStrip = smoothstep(0.55, 0.95, -R.x * 0.8 + R.y * 0.25);
        float horizonGlow = pow(1.0 - abs(R.y), 4.0) * 0.22;

        // Key light specular
        vec3 L = normalize(uKeyLightPos - vWorldPosition);
        vec3 H = normalize(L + V);
        float keySpec = pow(max(dot(N, H), 0.0), 64.0) * 0.95;

        // Fresnel silver rim
        float fresnel = pow(1.0 - max(dot(N, V), 0.0), 3.4);

        vec3 obsidian = vec3(0.022, 0.022, 0.028);
        vec3 titanium = vec3(0.16, 0.165, 0.18);
        vec3 silver = vec3(0.68, 0.69, 0.74);
        vec3 highlight = vec3(0.96, 0.96, 0.98);

        vec3 color = obsidian;
        color = mix(color, titanium, horizonGlow + sideStrip * 0.45);
        color = mix(color, silver, topSoftbox * 0.55 + fresnel * 0.5);
        color += highlight * (keySpec + pow(topSoftbox, 3.0) * 0.35);

        // Micro-dither to prevent dark gradient banding
        float grain = (hash(gl_FragCoord.xy) - 0.5) * 0.025;
        color += vec3(grain);

        gl_FragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
      }
    `;

    const uniforms = {
      uTime: { value: 0 },
      uMotionScale: { value: prefersReducedMotion ? 0 : 1 },
      uMouse: { value: new THREE.Vector2(0, 0) },
      uKeyLightPos: { value: new THREE.Vector3(4.0, 5.0, 5.0) },
    };

    const geometry = new THREE.IcosahedronGeometry(1.42, 48);
    const material = new THREE.ShaderMaterial({
      uniforms,
      vertexShader,
      fragmentShader,
    });

    const sculpture = new THREE.Mesh(geometry, material);
    sculpture.position.set(vpConfig.offsetX, vpConfig.offsetY, 0);
    sculpture.scale.setScalar(vpConfig.baseScale);
    scene.add(sculpture);

    let targetMouseX = 0;
    let targetMouseY = 0;

    const handlePointerMove = (e: MouseEvent) => {
      if (prefersReducedMotion) return;
      targetMouseX = (e.clientX / window.innerWidth) * 2 - 1;
      targetMouseY = -((e.clientY / window.innerHeight) * 2 - 1);
    };

    window.addEventListener("mousemove", handlePointerMove, { passive: true });

    const handleResize = () => {
      if (!container) return;
      const newWidth = container.clientWidth || window.innerWidth;
      const newHeight = container.clientHeight || window.innerHeight;
      if (newWidth === 0 || newHeight === 0) return;

      vpConfig = getViewportConfig(newWidth);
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

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      if (!isVisible || !isPageVisible) return;

      const elapsed = clock.getElapsedTime();

      if (!prefersReducedMotion) {
        uniforms.uTime.value = elapsed;

        uniforms.uMouse.value.x +=
          (targetMouseX - uniforms.uMouse.value.x) * 0.05;
        uniforms.uMouse.value.y +=
          (targetMouseY - uniforms.uMouse.value.y) * 0.05;

        uniforms.uKeyLightPos.value.x = 4.0 + uniforms.uMouse.value.x * 2.5;
        uniforms.uKeyLightPos.value.y = 5.0 + uniforms.uMouse.value.y * 2.5;

        const scrollProgress = Math.min(
          window.scrollY / Math.max(window.innerHeight, 1),
          1
        );

        sculpture.position.x = vpConfig.offsetX;
        sculpture.position.y =
          vpConfig.offsetY +
          Math.sin(elapsed * 0.7) * 0.05 -
          scrollProgress * 0.4;
        sculpture.position.z = -scrollProgress * 1.2;

        sculpture.scale.setScalar(
          vpConfig.baseScale * (1 - scrollProgress * 0.12)
        );
        sculpture.rotation.y = elapsed * 0.12 + uniforms.uMouse.value.x * 0.25;
        sculpture.rotation.x = uniforms.uMouse.value.y * 0.18;
      }

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(animationFrameId);
      observer.disconnect();
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      window.removeEventListener("mousemove", handlePointerMove);
      window.removeEventListener("resize", handleResize);

      geometry.dispose();
      material.dispose();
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
      className={`pointer-events-none select-none ${className}`}
      aria-hidden="true"
    />
  );
}

export default Hero3DObject;
