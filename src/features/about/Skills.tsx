import React from "react";
import { portfolio } from "@/data/portfolio";
import type { TechStackItem } from "@/types";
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

interface MarqueeRowProps {
  items: TechStackItem[];
  direction: "left" | "right";
}

function MarqueeRow({ items, direction }: MarqueeRowProps) {
  // 2 sets of items per track for wide-screen coverage and balanced density
  const baseSet = [...items, ...items];
  const animationClass =
    direction === "left" ? "animate-marquee-left" : "animate-marquee-right";

  return (
    <div className="relative flex overflow-hidden select-none py-6 [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
      <div className={`flex shrink-0 items-center gap-10 sm:gap-14 md:gap-20 pr-10 sm:pr-14 md:pr-20 ${animationClass}`}>
        {baseSet.map((item, idx) => {
          const Icon = getIconComponent(item.icon);
          return (
            <div
              key={`a-${item.name}-${idx}`}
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

      <div
        aria-hidden="true"
        className={`flex shrink-0 items-center gap-10 sm:gap-14 md:gap-20 pr-10 sm:pr-14 md:pr-20 ${animationClass}`}
      >
        {baseSet.map((item, idx) => {
          const Icon = getIconComponent(item.icon);
          return (
            <div
              key={`b-${item.name}-${idx}`}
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
