"use client";

import React, { useRef, useState } from "react";
import {
  motion,
  useScroll,
  useVelocity,
  useSpring,
  useTransform,
  useMotionValue,
  useAnimationFrame,
} from "framer-motion";
import { portfolio } from "@/data/portfolio";
import type { TechStackItem } from "@/types";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import {
  SiNextdotjs,
  SiReact,
  SiTypescript,
  SiJavascript,
  SiTailwindcss,
  SiHtml5,
  SiCss,
  SiFigma,
  SiSupabase,
  SiPostgresql,
  SiMysql,
  SiGit,
  SiGithub,
  SiPython,
  SiVercel,
  SiVite,
  SiFramer,
  SiDocker,
  SiPrisma,
  SiMongodb,
  SiFirebase,
  SiNetlify,
  SiGraphql,
  SiRedux,
  SiSass,
  SiLinux,
  SiBun,
  SiAstro,
  SiSvelte,
  SiVuedotjs,
  SiDjango,
  SiFastapi,
  SiFlask,
  SiPytorch,
  SiTensorflow,
  SiPandas,
  SiNumpy,
  SiScikitlearn,
  SiJupyter,
  SiPostman,
  SiJest,
  SiStorybook,
  SiRedis,
  SiKubernetes,
  SiCloudflare,
  SiNodedotjs,
  SiExpress,
} from "react-icons/si";
import { VscVscode } from "react-icons/vsc";
import { FiCode } from "react-icons/fi";

// Comprehensive Icon Registry supporting direct names and common aliases
const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  // Direct PascalCase names
  sinextdotjs: SiNextdotjs,
  sireact: SiReact,
  sitypescript: SiTypescript,
  sijavascript: SiJavascript,
  sitailwindcss: SiTailwindcss,
  sihtml5: SiHtml5,
  sicss: SiCss,
  sifigma: SiFigma,
  sisupabase: SiSupabase,
  sipostgresql: SiPostgresql,
  simysql: SiMysql,
  sigit: SiGit,
  sigithub: SiGithub,
  sipython: SiPython,
  sivercel: SiVercel,
  vscvscode: VscVscode,
  sivite: SiVite,
  siframer: SiFramer,
  sidocker: SiDocker,
  siprisma: SiPrisma,
  simongodb: SiMongodb,
  sifirebase: SiFirebase,
  sinetlify: SiNetlify,
  sigraphql: SiGraphql,
  siredux: SiRedux,
  sisass: SiSass,
  silinux: SiLinux,
  sibun: SiBun,
  siastro: SiAstro,
  sisvelte: SiSvelte,
  sivuedotjs: SiVuedotjs,
  sidjango: SiDjango,
  sifastapi: SiFastapi,
  siflask: SiFlask,
  sipytorch: SiPytorch,
  sitensorflow: SiTensorflow,
  sipandas: SiPandas,
  sinumpy: SiNumpy,
  siscikitlearn: SiScikitlearn,
  sijupyter: SiJupyter,
  sipostman: SiPostman,
  sijest: SiJest,
  sistorybook: SiStorybook,
  siredis: SiRedis,
  sikubernetes: SiKubernetes,
  sicloudflare: SiCloudflare,
  sinodedotjs: SiNodedotjs,
  siexpress: SiExpress,

  // Friendly aliases
  nextjs: SiNextdotjs,
  next: SiNextdotjs,
  react: SiReact,
  reactjs: SiReact,
  typescript: SiTypescript,
  ts: SiTypescript,
  javascript: SiJavascript,
  js: SiJavascript,
  tailwindcss: SiTailwindcss,
  tailwind: SiTailwindcss,
  html5: SiHtml5,
  html: SiHtml5,
  css3: SiCss,
  css: SiCss,
  figma: SiFigma,
  supabase: SiSupabase,
  postgresql: SiPostgresql,
  postgres: SiPostgresql,
  mysql: SiMysql,
  git: SiGit,
  github: SiGithub,
  vscode: VscVscode,
  code: VscVscode,
  python: SiPython,
  vercel: SiVercel,
  vite: SiVite,
  framer: SiFramer,
  framermotion: SiFramer,
  docker: SiDocker,
  prisma: SiPrisma,
  mongodb: SiMongodb,
  mongo: SiMongodb,
  firebase: SiFirebase,
  netlify: SiNetlify,
  graphql: SiGraphql,
  redux: SiRedux,
  sass: SiSass,
  scss: SiSass,
  linux: SiLinux,
  bun: SiBun,
  astro: SiAstro,
  svelte: SiSvelte,
  vue: SiVuedotjs,
  vuejs: SiVuedotjs,
  django: SiDjango,
  fastapi: SiFastapi,
  flask: SiFlask,
  pytorch: SiPytorch,
  tensorflow: SiTensorflow,
  pandas: SiPandas,
  numpy: SiNumpy,
  scikitlearn: SiScikitlearn,
  jupyter: SiJupyter,
  postman: SiPostman,
  jest: SiJest,
  storybook: SiStorybook,
  redis: SiRedis,
  kubernetes: SiKubernetes,
  cloudflare: SiCloudflare,
  nodejs: SiNodedotjs,
  node: SiNodedotjs,
  express: SiExpress,
  expressjs: SiExpress,
};

function getIconComponent(iconName: string): React.ComponentType<{ className?: string }> {
  const normalized = iconName.toLowerCase().replace(/[^a-z0-9]/g, "");
  return ICON_MAP[normalized] || FiCode;
}

function wrap(min: number, max: number, v: number): number {
  const rangeSize = max - min;
  return ((((v - min) % rangeSize) + rangeSize) % rangeSize) + min;
}

interface MarqueeRowProps {
  items: TechStackItem[];
  direction: "left" | "right";
}

function MarqueeRow({ items, direction }: MarqueeRowProps) {
  const prefersReducedMotion = usePrefersReducedMotion();
  const [isPaused, setIsPaused] = useState(false);

  // 2 sets of items per half-track for wide-screen coverage
  const baseSet = [...items, ...items];
  const baseVelocity = direction === "left" ? -1.8 : 1.8;

  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, {
    damping: 50,
    stiffness: 400,
  });
  const velocityFactor = useTransform(smoothVelocity, [0, 1000], [0, 4], {
    clamp: false,
  });
  const skewX = useTransform(smoothVelocity, [-1500, 0, 1500], [-3.5, 0, 3.5]);

  const directionFactor = useRef<number>(1);

  useAnimationFrame((_, delta) => {
    if (prefersReducedMotion || isPaused) return;

    let moveBy = directionFactor.current * baseVelocity * (delta / 1000);

    const vel = velocityFactor.get();
    if (vel < 0) {
      directionFactor.current = -1;
    } else if (vel > 0) {
      directionFactor.current = 1;
    }

    moveBy += directionFactor.current * moveBy * Math.abs(vel);
    baseX.set(wrap(-50, 0, baseX.get() + moveBy));
  });

  const x = useTransform(baseX, (v) => `${v}%`);

  if (prefersReducedMotion) {
    return (
      <div className="relative flex flex-wrap items-center justify-center gap-10 py-6">
        {items.map((item, idx) => {
          const Icon = getIconComponent(item.icon);
          return (
            <div key={`${item.name}-${idx}`} className="flex flex-col items-center gap-2">
              <Icon className="text-3xl sm:text-4xl text-zinc-400" />
              <span className="text-xs font-sans text-zinc-400">{item.name}</span>
            </div>
          );
        })}
      </div>
    );
  }

  return (
    <div className="relative flex overflow-hidden select-none py-6 [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
      <motion.div
        style={{ x, skewX }}
        className="flex w-max will-change-transform"
      >
        {[0, 1].map((halfIdx) => (
          <div
            key={halfIdx}
            aria-hidden={halfIdx === 1 ? true : undefined}
            className="flex shrink-0 items-center gap-10 sm:gap-14 md:gap-20 pr-10 sm:pr-14 md:pr-20"
          >
            {baseSet.map((item, idx) => {
              const Icon = getIconComponent(item.icon);
              return (
                <div
                  key={`${halfIdx}-${item.name}-${idx}`}
                  onMouseEnter={() => setIsPaused(true)}
                  onMouseLeave={() => setIsPaused(false)}
                  className="tech-icon-item group relative flex flex-col items-center justify-center cursor-pointer shrink-0 py-2"
                >
                  <span className="text-zinc-500/70 group-hover:text-white transition-all duration-300 group-hover:scale-115">
                    <Icon className="text-3xl sm:text-4xl md:text-5xl transition-transform duration-300" />
                  </span>
                  <span className="absolute -bottom-5 left-1/2 -translate-x-1/2 opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-200 pointer-events-none whitespace-nowrap text-xs sm:text-sm font-sans font-medium tracking-tight text-white drop-shadow-md z-20">
                    {item.name}
                  </span>
                </div>
              );
            })}
          </div>
        ))}
      </motion.div>
    </div>
  );
}

export function Skills() {
  const { techStack } = portfolio;

  // Fallback if techStack is undefined in old data
  const row1 = techStack?.row1 || [];
  const row2 = techStack?.row2 || [];

  return (
    <div className="marquee-wrapper w-full space-y-2 sm:space-y-4 py-2">
      {/* Track 1: Moving left */}
      <MarqueeRow items={row1} direction="left" />

      {/* Track 2: Moving right */}
      <MarqueeRow items={row2} direction="right" />
    </div>
  );
}

export default Skills;
