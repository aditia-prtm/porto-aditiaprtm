import type { Portfolio } from "@/types";

export const portfolio: Portfolio = {
  profile: {
    name: "Aditia Pratama",
    role: "Frontend Engineer",
    location: "Palembang, Indonesia",
    bio: "I'm Aditia Pratama, an engineer crafting high-performance digital experiences and thoughtful web interfaces at the intersection of design, motion, and code.",
    email: "mhdaditiapratama268@gmail.com",
    availability: "Available for select freelance & full-time roles",
  },

  seo: {
    title: "Aditia Pratama — Frontend Engineer",
    description:
      "Portfolio of Aditia Pratama: building high-performance digital products, WebGL experiences, and thoughtful web interfaces that feel effortless.",
    url: "https://aditiaprtm.vercel.app",
    keywords: [
      "Frontend Engineer",
      "UI Engineer",
      "WebGL",
      "Next.js",
      "React",
      "Tailwind CSS",
    ],
  },

  navigation: [
    { label: "Work", href: "#work" },
    { label: "About", href: "#about" },
    { label: "Services", href: "#services" },
    { label: "Contact", href: "#contact" },
  ],

  hero: {
    label: "Frontend Engineer, based in Palembang, Indonesia",
    heading: ["I build products that", "feel effortless."],
    description:
      "I'm Aditia Pratama, an Informatics Engineering student thath focused on full-stack web development, aiming to explore Artificial Intelligence and Machine Learning.",
    primaryCta: { label: "View my work", href: "#work" },
    secondaryCta: { label: "Get in touch", href: "#contact" },
  },

  socials: [
    { name: "GitHub", url: "https://github.com/aditia-prtm", handle: "@aditia-prtm" },
    { name: "LinkedIn", url: "https://www.linkedin.com/in/m-aditia-putra-pratama-a3b0bb376/", handle: "aditiapratama" },
    { name: "Instagram", url: "https://www.instagram.com/adtxprtm_", handle: "@adtxprtm_" },
    { name: "Email", url: "mailto:mhdaditiapratama268@gmail.com", handle: "mhdaditiapratama268@gmail.com" },
  ],

  projects: [
    {
      id: "srifoton",
      title: "SRIFOTON 2026",
      category: "Event Website",
      year: "2026",
      description:
        "Official website for SRIFOTON, a national annual informatics exhibition and competition by HMIF UNSRI.",
      tags: ["Next.js", "Supabase", "GROQ API", "TypeScript", "Tailwind CSS"],
      liveUrl: "https://srifoton.hmifunsri.com",
      githubUrl: "private",
      featured: true,
      previewGraphic: "shader",
    },
    {
      id: "nova-terminal",
      title: "Nova Financial Terminal",
      category: "Web Application",
      year: "2024",
      description:
        "Real-time asset intelligence workspace engineered with sub-millisecond data updates, kinetic charts, and keyboard-first command palettes.",
      tags: ["React 19", "TypeScript", "WebSockets", "Canvas API", "Tailwind CSS"],
      liveUrl: "https://example.com/nova-terminal",
      githubUrl: "https://github.com/aditia-prtm/nova-terminal",
      featured: true,
      previewGraphic: "analytics",
    },
    {
      id: "monolith-studio",
      title: "Monolith Architecture",
      category: "Art Direction & Development",
      year: "2023",
      description:
        "Immersive editorial portfolio showcasing avant-garde architectural works with momentum scrolling, dynamic light maps, and micro-interactions.",
      tags: ["Next.js", "Lenis", "Framer Motion", "Tailwind CSS"],
      liveUrl: "https://example.com/monolith",
      githubUrl: "https://github.com/aditia-prtm/monolith",
      featured: false,
      previewGraphic: "editorial",
    },
    {
      id: "scribe-engine",
      title: "Scribe AI Workspace",
      category: "Product Design & Engineering",
      year: "2023",
      description:
        "Distraction-free generative markdown canvas pairing contextual LLM latency streaming with an ultra-minimalist dark mode layout.",
      tags: ["Next.js", "TypeScript", "FastAPI", "Tailwind CSS", "OpenAI"],
      liveUrl: "https://example.com/scribe",
      githubUrl: "https://github.com/aditia-prtm/scribe",
      featured: false,
      previewGraphic: "ai",
    },
  ],

  skills: [
    {
      category: "Frontend Engineering",
      items: ["Next.js (App Router)", "React 19", "TypeScript", "Tailwind CSS v4", "State Machines", "Web Workers"],
    },
    {
      category: "Creative Development",
      items: ["WebGL / GLSL", "OGL", "Three.js", "Shader Programming", "Canvas 2D", "Interactive Audio"],
    },
  ],

  experience: [
    {
      company: "Studio Obsidian",
      role: "Lead Creative Developer",
      period: "2023 — Present",
      location: "Jakarta (Remote)",
      summary:
        "Leading technical architecture for brand experiences, interactive 3D web applications, and high-performance design systems.",
      highlights: [
        "Architected WebGL shaders and micro-interactions delivering 60 FPS across desktop and mobile devices",
        "Engineered scalable design system libraries consumed across 8+ international client platforms",
        "Improved Core Web Vitals to sub-1.2s LCP and zero layout shifts across enterprise web builds",
      ],
    },
    {
      company: "Aura Digital Labs",
      role: "Senior UI Engineer",
      period: "2021 — 2023",
      location: "Jakarta",
      summary:
        "Developed data-intensive fintech dashboards, design system components, and real-time streaming tools.",
      highlights: [
        "Built canvas-based high-throughput financial charting modules handling 50k+ data points per second",
        "Pioneered WCAG AA accessibility compliance across all company frontend repositories",
      ],
    },
    {
      company: "Nexa Tech",
      role: "Frontend Developer",
      period: "2020 — 2021",
      location: "Jakarta",
      summary:
        "Engineered responsive web applications, interactive landing pages, and component libraries with modern React and TypeScript.",
      highlights: [
        "Refactored legacy monolith into modular Next.js application, reducing build times by 45%",
        "Collaborated with product designers to implement pixel-perfect micro-animations",
      ],
    },
  ],

  services: [
    {
      id: "creative-dev",
      index: "01",
      title: "Creative Development & WebGL",
      description:
        "Bespoke shaders, 3D interactive graphics, and organic motion designed to captivate users while maintaining silky 60 FPS performance.",
      deliverables: [
        "Custom GLSL fragment & vertex shaders",
        "Interactive 3D canvas / OGL / Three.js scenes",
        "Kinetic scroll & mouse parallax experiences",
        "Graceful fallbacks for reduced-motion & low-power GPUs",
      ],
    },
    {
      id: "design-systems",
      index: "02",
      title: "Design Systems & UI Engineering",
      description:
        "Robust, type-safe component architectures that translate design tokens into reusable, accessible, and scalable interface primitives.",
      deliverables: [
        "Comprehensive Figma-to-code token mapping",
        "Accessible components meeting WCAG 2.1 AA",
        "Strict TypeScript APIs with variant management (cva)",
        "Documentation and interactive component playgrounds",
      ],
    },
    {
      id: "web-apps",
      index: "03",
      title: "Full-Stack Web Applications",
      description:
        "Modern Next.js web applications engineered for speed, clean modularity, search engine visibility, and seamless data flows.",
      deliverables: [
        "Next.js App Router architecture with Server Components",
        "Real-time data streaming & WebSocket integrations",
        "Edge computing & API route implementations",
        "Optimized database queries and state management",
      ],
    },
    {
      id: "performance",
      index: "04",
      title: "Performance & Accessibility Audit",
      description:
        "Deep profiling and optimization of web applications to achieve 95+ Lighthouse scores, sub-2s LCP, and zero cumulative layout shifts.",
      deliverables: [
        "Core Web Vitals profiling and remediation",
        "Bundle size splitting and dynamic import strategy",
        "Screen reader & keyboard navigation audits",
        "GPU memory and WebGL render loop optimizations",
      ],
    },
  ],

  contact: {
    heading: "Let's create something memorable.",
    subheading: "Open for select freelance projects and engineering opportunities.",
    description:
      "Whether you need an immersive creative experience, a design system from scratch, or a high-performance web application, my inbox is open.",
    email: "mhdaditiapratama268@gmail.com",
    location: "Palembang, Indonesia (GMT+7)",
    timezone: "UTC/GMT +7",
    status: "Currently available for Q1/Q2 engagements",
  },
};

