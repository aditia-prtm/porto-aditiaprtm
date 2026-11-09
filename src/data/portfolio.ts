import type { Portfolio } from "@/types";

export const portfolio: Portfolio = {
  profile: {
    name: "Aditia Pratama",
    role: "Frontend Engineer",
    location: "Palembang, Indonesia",
    bio: "Informatics Engineering student at Universitas Sriwijaya (UNSRI) crafting responsive web applications, interactive interfaces, and full-stack solutions.",
    email: "mhdaditiapratama268@gmail.com",
    availability: "Available for select freelance & full-time roles",
  },

  seo: {
    title: "Aditia Pratama — Frontend Engineer & Full-Stack Developer",
    description:
      "Portfolio of Aditia Pratama: Informatics Engineering student at UNSRI building responsive web applications, interactive interfaces, and full-stack solutions.",
    url: "https://aditiaprtm.vercel.app",
    keywords: [
      "Aditia Pratama",
      "Frontend Engineer",
      "Full-Stack Developer",
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Supabase",
      "UNSRI",
      "Palembang",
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
      "I'm Aditia Pratama, an Informatics Engineering student focused on full-stack web development, aiming to explore Artificial Intelligence and Machine Learning.",
    primaryCta: { label: "View my work", href: "#work" },
    secondaryCta: { label: "Get in touch", href: "#contact" },
  },

  about: {
    paragraphs: [
      "I am an Informatics Engineering student at Universitas Sriwijaya (UNSRI) based in Palembang, specializing in building modern web applications with thoughtful user experiences and robust architectures.",
      "My focus bridges frontend engineering and full-stack integration: architecting type-safe applications with Next.js, React, and TypeScript, integrating scalable BaaS backends with Supabase, and exploring practical implementations of Artificial Intelligence and Machine Learning.",
      "Driven by continuous learning and community impact, I actively contribute to campus tech organizations and open-ended software initiatives—from national informatics competition platforms to campus civic reporting tools.",
    ],
    philosophy: {
      quote: "Simplicity is not the absence of clutter, but the mastery of complexity.",
    },
    stats: [
      { label: "FOCUS", value: "Frontend & Full-Stack" },
      { label: "LOCATION", value: "Palembang, ID" },
      { label: "EDUCATION", value: "Informatics (UNSRI)" },
      { label: "STACK", value: "Next.js & Supabase" },
    ],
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
      image: "/work/Srifoton.png",
      liveUrl: "https://srifoton.hmifunsri.com",
      githubUrl: "private",
      featured: true,
    },
    {
      id: "laporunsri",
      title: "LaporUNSRI",
      category: "Web Application",
      year: "2026",
      description:
        "A campus civic reporting platform for voicing, mapping, and tracking problematic campus facilities and infrastructure.",
      tags: ["React.js", "Leaflet API", "TypeScript", "Supabase", "Tailwind CSS"],
      image: "/work/laporunsri.png",
      liveUrl: "https://lapor-unsri.vercel.app",
      githubUrl: "private",
      featured: true,
    },
  ],

  skills: [
    {
      category: "Frontend Engineering",
      items: ["Next.js", "React.js", "TypeScript", "Tailwind CSS", "State Machines", "Web Workers"],
    },
    {
      category: "Backend Engineering",
      items: ["Node.js", "Express.js", "Supabase", "PostgreSQL", "MySQL"],
    },
    {
      category: "Data Science & AI",
      items: ["Python", "Scikit-learn", "Pandas", "NumPy"],
    },
    {
      category: "Tools & Platform",
      items: ["Git", "GitHub", "Figma", "VS Code", "Vercel", "Netlify", "Railway"],
    },
    {
      category: "Languages",
      items: ["English", "Indonesia"],
    },
  ],

  experience: [
    {
      company: "Himpunan Mahasiswa Informatika UNSRI",
      role: "Information Technology Development Staff",
      period: "2026 — 2027",
      location: "Palembang",
      summary:
        "Contributed to departmental web initiatives and digital platforms, supporting student organization operations through technology solutions and educational programming.",
      highlights: [
        "Applied modern full-stack development skills that support organizational needs.",
        "Served as the Curriculum Division Coordinator for the 2026 IT Freshmen Programming Training, designing and overseeing the delivery of foundational programming modules for new students."
      ],
    },
    {
      company: "SRIFOTON",
      role: "Web Developer",
      period: "2026",
      location: "Palembang",
      summary:
        "Developed, scaled, and updated cross-functional features and dynamic content across multiple web pages to meet shifting requirements.",
      highlights: [
        "Engineered the secure authentication module and integrated smooth UI animations to elevate the overall user experience",
        "Resolved complex layout bugs and cross-device responsiveness issues, ensuring seamless platform performance on all screen sizes."
      ],
    },
  ],

  services: [
    {
      id: "frontend-development",
      index: "01",
      title: "Frontend Web Development",
      description:
        "Building responsive, fast, and interactive web applications using Next.js, React, and TypeScript with clean code architecture and fluid user experiences.",
      deliverables: [
        "Modern Next.js App Router & React component development",
        "Type-safe application architecture with TypeScript",
        "Responsive, mobile-first styling with Tailwind CSS",
        "Smooth micro-interactions and transitions",
      ],
    },
    {
      id: "fullstack-baas",
      index: "02",
      title: "Full-Stack & BaaS Integration",
      description:
        "Connecting modern frontend interfaces with robust backend architectures, secure authentication, and real-time cloud databases.",
      deliverables: [
        "Supabase database design and Row Level Security (RLS)",
        "Relational database management (PostgreSQL & MySQL)",
        "RESTful API endpoints and Node.js server logic",
        "Role-based authentication & session management",
      ],
    },
    {
      id: "interactive-apis",
      index: "03",
      title: "API & Interactive Services",
      description:
        "Integrating third-party services, interactive map solutions, and AI endpoints to power smart, dynamic, and data-driven web applications.",
      deliverables: [
        "Interactive geolocation & Leaflet mapping systems",
        "AI/LLM integrations via GROQ & cloud AI APIs",
        "Real-time data streaming & live state synchronization",
        "Resilient client-server data fetching & error handling",
      ],
    },
    {
      id: "figma-to-code",
      index: "04",
      title: "Figma to Code & UI Engineering",
      description:
        "Translating design mockups into pixel-perfect, accessible, and production-ready code with meticulous attention to detail.",
      deliverables: [
        "Pixel-perfect Figma to React/Next.js implementation",
        "Modular, reusable UI component systems",
        "Semantic HTML & WCAG accessibility best practices",
        "Cross-browser compatibility & device optimization",
      ],
    },
  ],

  contact: {
    heading: "Let's create something memorable.",
    subheading: "Open for freelance projects and engineering opportunities.",
    description:
      "Whether you need a modern web application, frontend engineering, API integration, or collaboration on tech initiatives, my inbox is always open.",
    email: "mhdaditiapratama268@gmail.com",
    location: "Palembang, Indonesia (GMT+7)",
    timezone: "UTC/GMT +7 (WIB)",
    status: "Open for freelance & engineering opportunities",
  },
};

