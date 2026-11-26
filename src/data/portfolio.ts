import type { Portfolio } from "@/types";

export const portfolio: Portfolio = {
  profile: {
    name: "Aditia Pratama",
    role: "Frontend Developer",
    location: "Palembang, Indonesia",
    bio: "Informatics Engineering student at Universitas Sriwijaya (UNSRI) crafting responsive web applications, interactive interfaces, and modern frontend solutions.",
    email: "mhdaditiapratama268@gmail.com",
    availability: "Available for select freelance & full-time roles",
    resumeUrl: "/CV M. Aditia Putra Pratama.pdf",
  },

  seo: {
    title: "Aditia Pratama | Frontend Developer",
    description:
      "Portfolio of Aditia Pratama: Informatics Engineering student at UNSRI building responsive web applications, interactive interfaces, and modern frontend solutions.",
    url: "https://aditiaprtm.vercel.app",
    keywords: [
      "Aditia Pratama",
      "Frontend Developer",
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
    { label: "About", href: "#about" },
    { label: "Work", href: "#work" },
    { label: "Experience", href: "#experience" },
    { label: "Contact", href: "#contact" },
  ],

  hero: {
    label: "Frontend Developer, based in Palembang, Indonesia",
    heading: "Aditia Pratama",
    description:
      "Frontend developer crafting interactive, high-performance web experiences and exploring the intersection of modern interfaces with Artificial Intelligence.",
    primaryCta: { label: "View my work", href: "#work" },
    secondaryCta: { label: "Get in touch", href: "#contact" },
  },

  about: {
    paragraphs: [
      "Based in Palembang, I specialize in engineering modern web applications with deliberate user experience, refined motion, and scalable frontend architectures.",
      "My core focus centers on building type-safe applications with Next.js, React, and TypeScript, backed by Supabase and cloud tooling, while actively exploring practical implementations of Artificial Intelligence and Machine Learning.",
      "Currently pursuing Informatics Engineering at Universitas Sriwijaya (UNSRI), I actively contribute to campus tech organizations and platforms, from national informatics competition systems to civic reporting applications.",
    ],
    philosophy: {
      quote: "Don't be a know-it-all. Be a learn-it-all.",
    },
    stats: [
      { label: "FOCUS", value: "Frontend Development" },
      { label: "LOCATION", value: "Palembang, ID" },
      { label: "EDUCATION", value: "Informatics Engineering" },
      { label: "PASSION", value: "AI & Machine Learning" },
    ],
  },

  socials: [
    { name: "GitHub", url: "https://github.com/aditia-prtm", handle: "@aditia-prtm" },
    { name: "LinkedIn", url: "https://www.linkedin.com/in/m-aditia-putra-pratama-a3b0bb376/", handle: "m-aditia-putra-pratama" },
    { name: "Instagram", url: "https://www.instagram.com/adtxprtm_", handle: "@adtxprtm_" },
    { name: "Email", url: "mailto:mhdaditiapratama268@gmail.com", handle: "mhdaditiapratama268@gmail.com" },
  ],

  projects: [
    {
      id: "srifoton",
      title: "SRIFOTON 2026",
      category: "EVENT WEBSITE",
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
      title: "LAPORUNSRI",
      category: "WEB APPLICATION",
      year: "2026",
      description:
        "A campus civic reporting platform for voicing, mapping, and tracking problematic campus facilities and infrastructure.",
      tags: ["React.js", "Leaflet API", "TypeScript", "Supabase", "Tailwind CSS"],
      image: "/work/laporunsri.png",
      liveUrl: "https://lapor-unsri.vercel.app",
      githubUrl: "private",
      featured: true,
    },
    {
      id: "tourkampus",
      title: "TOURKAMPUS",
      category: "WEB APPLICATION",
      year: "2026",
      description:
        "A website for visualizing Hamiltonian cycles using the nearest neighbor algorithm, featuring a graph integrated with a campus map.",
      tags: ["React.js", "Leaflet API", "TypeScript", "Tailwind CSS"],
      image: "/work/tourkampus.png",
      liveUrl: "https://tour-kampus.vercel.app",
      githubUrl: "https://github.com/aditia-prtm/TourKampus",
      featured: false,
    },
  ],      

  skills: [
    {
      category: "Frontend Development",
      items: ["Next.js", "React.js", "TypeScript", "Tailwind CSS", "State Machines", "Web Workers"],
    },
    {
      category: "Database & BaaS",
      items: ["Supabase", "PostgreSQL", "MySQL"],
    },
    {
      category: "Data Science & AI",
      items: ["Python", "Scikit-learn", "Pandas", "NumPy"],
    },
    {
      category: "Tools & Platform",
      items: ["Git", "GitHub", "Figma", "VS Code", "Jupyter Notebook", "Vercel", "Netlify", "Railway"],
    },
  ],

  techStack: {
    row1: [
      { name: "Next.js", icon: "SiNextdotjs" },
      { name: "React", icon: "SiReact" },
      { name: "TypeScript", icon: "SiTypescript" },
      { name: "Tailwind CSS", icon: "SiTailwindcss" },
      { name: "Figma", icon: "SiFigma" },
    ],
    row2: [
      { name: "Supabase", icon: "SiSupabase" },
      { name: "PostgreSQL", icon: "SiPostgresql" },
      { name: "Git", icon: "SiGit" },
      { name: "GitHub", icon: "SiGithub" },
      { name: "Vercel", icon: "SiVercel" },
    ],
  },

  experience: [
    {
      company: "HMIF UNSRI",
      role: "IT Development Staff",
      period: "2026 - 2027",
      location: "Palembang",
      summary:
        "Contributed to departmental web initiatives and digital platforms, supporting student organization operations through technology solutions and educational programming.",
      highlights: [
        "Applied modern frontend and web development skills that support organizational needs.",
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
        "Developed the secure authentication module and integrated smooth UI animations to elevate the overall user experience.",
        "Resolved complex layout bugs and cross-device responsiveness issues, ensuring seamless platform performance on all screen sizes."
      ],
    },
  ],

  achievements: [
    {
      year: "2025",
      title: "Runner Up - Competitive Programming SRIFOTON",
      issuer: "Universitas Sriwijaya",
      level: "National Level",
      category: "honor",
      image: "/certificates/srifoton25.webp",
    },
    {
      year: "2025",
      title: "3rd Place Winner - Code League Informatics Engineering",
      issuer: "HMIF UNSRI",
      level: "Departmental Level",
      category: "honor",
      image: "/certificates/code-league.webp",
    },
    {
      year: "2024",
      title: "7th Place Winner - OSNP Informatika",
      issuer: "BPTI Puspresnas Kemendikbudristek",
      level: "Provincial Level",
      category: "honor",
      image: "/certificates/7th-osnp.webp",
    },
    {
      year: "2023",
      title: "Finalist - OSNP Informatika",
      issuer: "BPTI Puspresnas Kemendikbudristek",
      level: "Provincial Level",
      category: "honor",
      image: "/certificates/finalist-osnp.webp",
    },
  ],

  contact: {
    heading: "Let's create something memorable.",
    subheading: "Open for freelance projects and development opportunities.",
    description:
      "Whether you need a modern web application, frontend development, API integration, or collaboration on tech initiatives, my inbox is always open.",
    email: "mhdaditiapratama268@gmail.com",
    location: "Palembang, Indonesia",
    timezone: "GMT+7 · WIB",
    status: "Open for freelance & development opportunities",
  },
};

