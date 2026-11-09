# Architecture

This document describes how the portfolio is structured, why it is structured that way, and the rules to follow when adding code. Read it before making changes. Both humans and AI coding agents should treat it as the source of truth.

---

## 1. Overview

A personal portfolio website, starting with the **Hero section** and designed to grow section by section (Work, About, Services, Contact).

| Concern | Choice |
| --- | --- |
| Framework | Next.js (App Router), latest stable |
| Language | TypeScript (`strict: true`) |
| Styling | Tailwind CSS v4, design tokens in `@theme` |
| Animation (UI) | Framer Motion |
| Animation (background) | OGL + custom GLSL fragment shader |
| Fonts | `next/font/google` (Space Grotesk) |
| Content language | **English only** (all visible copy) |
| Package manager | pnpm |
| Hosting | Vercel |

### Design goals

1. **Fast by default.** Server Components first, client JavaScript only where interaction or WebGL requires it.
2. **Modular.** Each page section is a self-contained feature that can be added, removed, or reordered without touching the others.
3. **Content separated from code.** All copy, links, projects, and metadata live in one typed file, `src/data/portfolio.ts`, not inside JSX.
4. **Accessible and resilient.** Works without WebGL, respects `prefers-reduced-motion`, keeps contrast and focus states.

---

## 2. Directory structure

```
portfolio/
├── public/
│   └── images/
├── src/
│   ├── app/            # Routing only: layout, page, globals.css
│   ├── features/       # One folder per page section
│   │   └── hero/       # Hero.tsx, background, shaders, hero.config.ts
│   ├── components/     # Shared and reusable, feature-agnostic
│   │   ├── ui/         # Primitives: Button, Container, Heading
│   │   ├── layout/     # Navbar, Footer
│   │   └── motion/     # Framer Motion wrappers (Reveal, Stagger)
│   ├── data/
│   │   └── portfolio.ts   # SINGLE source of truth for all portfolio info
│   ├── hooks/          # Reusable hooks (reduced motion, page visibility, WebGL support)
│   ├── lib/            # Utilities (cn(), fonts, env)
│   └── types/          # Shared TypeScript types
├── ARCHITECTURE.md
└── README.md
```

### Folder responsibilities

- **`app/`**: routing only. Composes sections, no business logic.
- **`features/`**: each section is self-contained (component, background, shaders, config). Adding "Work" later means adding `features/work/`.
- **`components/`**: shared building blocks used by two or more features.
- **`data/`**: all portfolio content lives in `portfolio.ts`. Nothing else stores copy, links, or project info.
- **`hooks/`, `lib/`, `types/`**: framework-agnostic helpers and shared types.

---

## 3. Layering and dependency rules

Dependencies flow in **one direction only**:

```
app  →  features  →  components  →  hooks / lib / data / types
```

Rules:

1. `app/` imports from `features/` and `components/layout`. It contains no business logic and no styling beyond layout.
2. `features/*` may import from `components/`, `hooks/`, `lib/`, `data/`, `types/`.
3. **Features never import from other features.** If two sections need the same thing, move it to `components/` or `lib/`.
4. `components/` never imports from `features/` or `app/`.
5. `lib/` and `data/` have no React or Next.js imports (except `lib/fonts.ts` and `lib/env.ts`, which are Next-specific by nature).
6. Always import through the `@/` alias, never with long relative paths (`../../../`).
7. Each feature exposes its public API through its `index.ts`. Other code imports from `@/features/hero`, not from its internal files.

Enforce with ESLint (`eslint-plugin-import` restricted paths or `eslint-plugin-boundaries`).

---

## 4. Rendering strategy

| Piece | Type | Reason |
| --- | --- | --- |
| `app/layout.tsx`, `app/page.tsx` | Server Component | Static, SEO-friendly |
| `Hero.tsx`, `Navbar.tsx` | Server Component | Pure markup and copy |
| `HeroBackground.tsx` | Client Component (`"use client"`) | Needs browser APIs and `dynamic(..., { ssr: false })` |
| `HeroCanvas.tsx` | Client Component | WebGL, `requestAnimationFrame`, DOM events |
| `Reveal.tsx` (Framer Motion) | Client Component | Animation runtime |

Principle: **client components are leaf islands.** Keep `"use client"` as deep in the tree as possible so the heading, paragraph, and buttons are still server-rendered HTML (good for LCP and SEO).

The page is statically generated at build time. No runtime data fetching is needed for the Hero.

---

## 5. Hero feature design

### 5.1 Component tree

```
page.tsx
└── Hero (server)
    ├── HeroBackground (client, dynamic import, ssr: false)
    │   ├── HeroCanvas        # WebGL path
    │   └── HeroFallback      # Static CSS path
    ├── Navbar (server)
    └── Content: label, heading, paragraph, 2 buttons, corner details
```

### 5.2 Background lifecycle (`HeroCanvas`)

1. On mount, check `useWebGLSupport()` and `usePrefersReducedMotion()`.
   - If WebGL is unavailable **or** reduced motion is requested, render `HeroFallback` instead.
2. Create the OGL `Renderer` (DPR capped at 2) and append its canvas.
3. Build a full-screen triangle with a `Program` using `hero.vert.ts` and `hero.frag.ts`.
4. Uniforms: `uTime`, `uResolution`, `uMouse`, plus constants from `hero.config.ts`.
5. Run a `requestAnimationFrame` loop. Pause when `usePageVisibility()` reports a hidden tab.
6. Observe size with `ResizeObserver` and update the renderer and `uResolution`.
7. Smooth mouse movement with lerp before passing it to `uMouse`.
8. On unmount: cancel the frame, remove listeners, call `gl.getExtension('WEBGL_lose_context')?.loseContext()`, remove the canvas.

### 5.3 Shader approach

- Domain-warped fbm (fractal Brownian motion) noise produces flowing, fabric-like waves.
- Output is mapped to 3 to 4 gray tones.
- Animated film grain (per-pixel random noise, seeded by time) is added last.
- Movement speed is very slow (around 0.05 to 0.1) and loops seamlessly.

### 5.4 Tunable constants (`hero.config.ts`)

All visual tuning lives in one place so it can be adjusted without reading GLSL:

```ts
export const heroBackground = {
  speed: 0.08,
  warpStrength: 1.2,
  contrast: 1.4,
  grainIntensity: 0.12,
  mouseInfluence: 0.15,
  maxDpr: 2,
} as const;
```

### 5.5 Layering (z-index)

| Layer | Position | z-index |
| --- | --- | --- |
| Background canvas / fallback | `fixed inset-0` | `-1` |
| Hero content | `relative` | `10` |
| Navbar | `fixed` or `absolute` top | `50` |

---

## 6. Styling and design system

- **Tokens first.** Colors, fonts, and radii are defined once in `globals.css` under `@theme` (for example `--color-bg`, `--color-fg`, `--font-display`) and used through Tailwind utilities.
- **No magic values.** No hard-coded hex colors in components.
- **Fluid type.** The hero heading uses `clamp()` for size, with tight line-height and letter-spacing.
- **Mobile first.** Base styles target small screens; `md:` and `lg:` add complexity.
- **`cn()` helper** (`clsx` + `tailwind-merge`) is the only way to compose conditional class names.
- **Variants** for components like `Button` use `class-variance-authority` (cva).

---

## 7. Content: `src/data/portfolio.ts`

This file is the **single source of truth** for everything about the portfolio. Components read from it; they never hard-code strings.

```ts
// src/data/portfolio.ts
import type { Portfolio } from "@/types";

export const portfolio = {
  profile: {
    name: "[Your Name]",
    role: "[Your Role]",
    location: "[Your City]",
    bio: "[2-3 sentence intro]",
    email: "[you@email.com]",
  },
  seo: {
    title: "[Your Name] | [Your Role]",
    description: "[One-sentence description]",
    url: "https://[your-domain].com",
  },
  navigation: [
    { label: "Work", href: "#work" },
    { label: "About", href: "#about" },
    { label: "Services", href: "#services" },
    { label: "Contact", href: "#contact" },
  ],
  hero: {
    label: "[Your role], based in [your city]",
    heading: "[Strong one-line statement about what you do]",
    description: "[Short intro paragraph]",
    primaryCta: { label: "View my work", href: "#work" },
    secondaryCta: { label: "Get in touch", href: "#contact" },
  },
  socials: [
    { name: "GitHub", url: "" },
    { name: "LinkedIn", url: "" },
  ],
  projects: [],      // { title, description, tags, image, href }
  skills: [],        // { category, items }
  experience: [],    // { company, role, period, summary }
  services: [],      // { title, description }
} satisfies Portfolio;
```

Rules:

- The `Portfolio` type is defined in `src/types/index.ts`, so every field is type-checked.
- All visible content is **English**.
- New sections add their own key here (for example `projects`), rather than creating separate config files.
- If a CMS or MDX is added later (for case studies), keep `portfolio.ts` as the index and load long-form content from `src/content/`.

---

## 8. Performance, accessibility, and SEO

### Performance

- Server Components by default; client JS only for the canvas and animations.
- WebGL canvas loaded with `next/dynamic` and `ssr: false`, so it does not block first paint.
- DPR capped at 2; render loop paused on hidden tabs; context released on unmount.
- Fonts via `next/font` (self-hosted, `display: swap`, no layout shift).
- Images via `next/image` with explicit sizes.
- Targets: Lighthouse Performance and Accessibility 95+, LCP under 2.5s, CLS under 0.1.

### Accessibility

- Semantic landmarks (`header`, `nav`, `main`, `section`) and one `h1` per page.
- Canvas is decorative: `aria-hidden="true"`.
- Visible `:focus-visible` states on all interactive elements.
- Text contrast meets WCAG AA over the animated background (verify against the lightest wave areas).
- `prefers-reduced-motion` disables the shader and entrance animations.

### SEO

- `metadata` export in `layout.tsx` (title template, description, Open Graph, Twitter card).
- `sitemap.ts` and `robots.ts` in `app/`.
- Canonical URL and `lang="en"` on `<html>`.

---

## 9. Quality tooling

| Tool | Purpose |
| --- | --- |
| ESLint (`next/core-web-vitals`, TypeScript rules) | Linting and import boundaries |
| Prettier + `prettier-plugin-tailwindcss` | Formatting and class sorting |
| TypeScript `strict` | Type safety |
| Husky + lint-staged | Lint and format on commit |
| Vitest + Testing Library | Unit tests for hooks and utilities |
| Playwright (optional) | Smoke test: page loads, hero heading visible, no console errors |
| GitHub Actions | CI: install, lint, typecheck, test, build |

Commit style: Conventional Commits (`feat:`, `fix:`, `chore:`, `refactor:`).

---

## 10. Environment and deployment

- `.env.example` documents every variable; real values stay in `.env.local` (git-ignored).
- Validate variables at startup in `lib/env.ts` so misconfiguration fails fast.
- Deploy to Vercel. Preview deployments per pull request; production from `main`.

---

## 11. Conventions

- **Files:** components `PascalCase.tsx`; hooks `useCamelCase.ts`; utilities and config `camelCase.ts`.
- **Exports:** named exports for components (default only where Next.js requires it, like `page.tsx`).
- **Props:** typed with an explicit interface; no `any`.
- **Comments:** explain *why*, not *what*. Shader code is commented section by section (noise, warp, tone mapping, grain).
- **One component per file**, colocated with its feature unless reused by two or more features.

---

## 12. Extending the site

To add a new section (for example, **Work**):

1. Create `src/features/work/` with `Work.tsx` and `index.ts`.
2. Add its data to `src/data/portfolio.ts` (for example the `projects` array).
3. Import `Work` in `app/page.tsx` and place it after `Hero`.
4. Add or confirm its link in `portfolio.navigation`.
5. If it needs a shared primitive, add it to `components/ui/` (not inside the feature).

Planned sections: **Work**, **About**, **Services**, **Contact**.

---

## 13. Decision log

| Decision | Reason | Trade-off |
| --- | --- | --- |
| OGL over three.js | Much smaller bundle for a single full-screen shader | Fewer built-in helpers |
| Shader as TS string exports | No custom webpack loader needed | No GLSL syntax highlighting by default |
| `features/` over flat `components/` | Keeps each section self-contained and removable | One extra level of folders |
| CSS fallback for the background | Resilience on weak devices and reduced motion | Slightly less rich visually |
| One `data/portfolio.ts` for all content | One place to edit everything about the portfolio | The file grows as sections are added; split by key if it gets too long |