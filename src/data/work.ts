import type { Project } from "@/types";

export interface WorkProject extends Project {
  slug: string;
  href: string;
  imageMobile?: string;
  galleryInterval?: number; // seconds per frame, default 0.45
  focus?: [number, number]; // [x, y] in 0..1, default [0.5, 0.35]
}

export const workProjects: WorkProject[] = [
  {
    id: "srifoton",
    slug: "srifoton",
    title: "SRIFOTON 2026",
    category: "EVENT WEBSITE",
    year: "2026",
    description:
      "Official website for SRIFOTON, a national annual informatics exhibition and competition by HMIF UNSRI.",
    tags: ["Next.js", "Supabase", "GROQ API", "TypeScript", "Tailwind CSS"],
    image: "/work/Srifoton.png",
    imageMobile: "/work/srifoton-m.webp",
    gallery: [
      "/work/srifoton/1_srifoton.png",
      "/work/srifoton/2_srifoton.png",
      "/work/srifoton/3_srifoton.png",
      "/work/srifoton/4_srifoton.png",
      "/work/srifoton/5_srifoton.png",
    ],
    galleryInterval: 1,
    focus: [0.5, 0.35],
    href: "https://srifoton.hmifunsri.com",
    liveUrl: "https://srifoton.hmifunsri.com",
    githubUrl: "private",
    featured: true,
  },
  {
    id: "laporunsri",
    slug: "laporunsri",
    title: "LAPORUNSRI",
    category: "WEB APPLICATION",
    year: "2026",
    description:
      "A campus civic reporting platform for voicing, mapping, and tracking problematic campus facilities and infrastructure.",
    tags: ["React.js", "Leaflet API", "TypeScript", "Supabase", "Tailwind CSS"],
    image: "/work/laporunsri.png",
    imageMobile: "/work/laporunsri-m.webp",
    gallery: [
      "/work/laporunsri/1_laporunsri.png",
      "/work/laporunsri/2_laporunsri.png",
      "/work/laporunsri/3_laporunsri.png",
      "/work/laporunsri/4_laporunsri.png",
      "/work/laporunsri/5_laporunsri.png",
    ],
    galleryInterval: 0.85,
    focus: [0.5, 0.35],
    href: "https://lapor-unsri.vercel.app",
    liveUrl: "https://lapor-unsri.vercel.app",
    githubUrl: "https://github.com/aditia-prtm/LaporUNSRI",
    featured: true,
  },
  {
    id: "stackmatch",
    slug: "stackmatch",
    title: "STACKMATCH",
    category: "WEBSITE TOOL",
    year: "2026",
    description:
      "A website for determining the match percentage between job openings and a user's skills, complete with a roadmap.",
    tags: ["Next.js", "GROQ API", "TypeScript", "Supabase", "Tailwind CSS"],
    image: "/work/stackmatch.png",
    imageMobile: "/work/stackmatch-m.webp",
    gallery: [
      "/work/stackmatch/1_stackmatch.png",
      "/work/stackmatch/2_stackmatch.png",
      "/work/stackmatch/3_stackmatch.png",
      "/work/stackmatch/4_stackmatch.png",
      "/work/stackmatch/5_stackmatch.png",
    ],
    galleryInterval: 1.05,
    focus: [0.5, 0.35],
    href: "https://staackmatch.vercel.app",
    liveUrl: "https://staackmatch.vercel.app",
    githubUrl: "https://github.com/aditia-prtm/StackMatch",
    featured: true,
  },
  {
    id: "tourkampus",
    slug: "tourkampus",
    title: "TOURKAMPUS",
    category: "WEB APPLICATION",
    year: "2026",
    description:
      "A website for visualizing Hamiltonian cycles using the nearest neighbor algorithm, featuring a graph integrated with a campus map.",
    tags: ["React.js", "Leaflet API", "TypeScript", "Tailwind CSS"],
    image: "/work/tourkampus.png",
    imageMobile: "/work/tourkampus-m.webp",
    gallery: [
      "/work/tourkampus/1_tourkampus.png",
      "/work/tourkampus/2_tourkampus.png",
      "/work/tourkampus/3_tourkampus.png",
      "/work/tourkampus/4_tourkampus.png",
    ],
    galleryInterval: 0.7,
    focus: [0.5, 0.35],
    href: "https://tour-kampus.vercel.app",
    liveUrl: "https://tour-kampus.vercel.app",
    githubUrl: "https://github.com/aditia-prtm/TourKampus",
    featured: false,
  },
  {
    id: "focusboard",
    slug: "focusboard",
    title: "FOCUSBOARD",
    category: "WEB APPLICATION",
    year: "2026",
    description:
      "a productivity web application that combines project-based to-do lists (Kanban), task-specific focus timers (Pomodoro), and a statistics dashboard (tracking focus time, completed tasks, and daily streaks). Data is stored in Supabase, allowing for access from any device upon logging in.",
    tags: ["React.js", "Supabase", "Tailwind CSS", "Framer Motion"],
    image: "/work/focusboard.png",
    imageMobile: "/work/focusboard-m.webp",
    gallery: [
      "/work/focusboard/1_focusboard.png",
      "/work/focusboard/2_focusboard.png",
      "/work/focusboard/3_focusboard.png",
      "/work/focusboard/4_focusboard.png",
      "/work/focusboard/5_focusboard.png",
    ],
    galleryInterval: 0.8,
    focus: [0.5, 0.35],
    href: "https://foocusboard.vercel.app",
    liveUrl: "https://foocusboard.vercel.app",
    githubUrl: "https://github.com/aditia-prtm/FocusBoard",
    featured: false,
  },
];
