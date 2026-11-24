import type { Project } from "@/types";

export interface WorkProject extends Project {
  slug: string;
  href: string;
  imageMobile?: string;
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
    focus: [0.5, 0.35],
    href: "https://lapor-unsri.vercel.app",
    liveUrl: "https://lapor-unsri.vercel.app",
    githubUrl: "private",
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
    focus: [0.5, 0.35],
    href: "https://tour-kampus.vercel.app",
    liveUrl: "https://tour-kampus.vercel.app",
    githubUrl: "https://github.com/aditia-prtm/TourKampus",
    featured: false,
  },
];
