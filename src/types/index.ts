/**
 * Portfolio Type Definitions
 * Strict types for all portfolio content, configuration, and components
 */

export interface Profile {
  name: string;
  role: string;
  location: string;
  bio: string;
  email: string;
  availability: string;
  resumeUrl?: string;
}

export interface Seo {
  title: string;
  description: string;
  url: string;
  ogImage?: string;
  keywords: string[];
}

export interface NavItem {
  label: string;
  href: string;
}

export interface Cta {
  label: string;
  href: string;
}

export interface HeroData {
  label: string;
  heading: string | [string, string];
  description: string;
  primaryCta: Cta;
  secondaryCta: Cta;
}

export interface SocialLink {
  name: string;
  url: string;
  handle?: string;
}

export interface Project {
  id: string;
  title: string;
  category: string;
  year: string;
  description: string;
  tags: string[];
  image?: string;
  gallery?: string[];
  liveUrl?: string;
  githubUrl?: string;
  featured?: boolean;
  previewGraphic?: "shader" | "analytics" | "editorial" | "ai";
}

export interface SkillCategory {
  category: string;
  items: string[];
}

export interface TechStackItem {
  name: string;
  icon: string;
}

export interface TechStackGroup {
  row1: TechStackItem[];
  row2: TechStackItem[];
}

export interface Experience {
  company: string;
  role: string;
  period: string;
  location: string;
  summary: string;
  highlights: string[];
}

export interface Achievement {
  year: string;
  title: string;
  issuer: string;
  level: string;
  category?: "honor" | "certification";
  image?: string;
  url?: string;
}

export interface Service {
  id: string;
  index: string;
  title: string;
  description: string;
  deliverables: string[];
}

export interface ContactData {
  heading: string;
  subheading: string;
  description: string;
  email: string;
  location: string;
  timezone: string;
  status: string;
}

export interface AboutData {
  paragraphs: string[];
  philosophy: {
    quote: string;
    author?: string;
  };
  stats: Array<{ label: string; value: string }>;
  resumeUrl?: string;
}

export interface Portfolio {
  profile: Profile;
  seo: Seo;
  navigation: NavItem[];
  hero: HeroData;
  about: AboutData;
  socials: SocialLink[];
  projects: Project[];
  skills?: SkillCategory[];
  techStack: TechStackGroup;
  experience: Experience[];
  achievements?: Achievement[];
  services?: Service[];
  contact: ContactData;
}

