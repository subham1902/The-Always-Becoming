<div align="center">
  <img src="assets/banner.jpg" alt="The Always Becoming â€” Systems Thinking, Mental Models & Intentional Living" width="100%" />

  <br /><br />

  [![React 19](https://img.shields.io/badge/React-19-20232A?style=flat-square&logo=react&logoColor=61DAFB)](https://react.dev/)
  [![TypeScript](https://img.shields.io/badge/TypeScript-5.8-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
  [![Motion](https://img.shields.io/badge/Motion-Animated%20UI-F59E0B?style=flat-square)](https://motion.dev/)
  [![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-v4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
</div>

# The Always Becoming

**Live Site:** https://thealwaysbecoming.com

> *Depth over noise. Systems over shortcuts.*

**The Always Becoming** is an editorial knowledge platform dedicated to lifelong learning, systems thinking, mental models, leadership, and intentional livingâ€”built with React 19, TypeScript, Motion, and Tailwind CSS v4.

---

## Editorial Pillars & Experience

- **Foundational Pillars (`PillarGrid` & `content.ts`):** Curated long-form essays across three core themesâ€”**BUILD** (*Systems Beat Motivation*), **THINK** (*The Models That Shape Decisions*: First Principles & Second-Order Thinking), and **CREATE** (*Writing as a Thinking Tool*).
- **Distraction-Free Reading (`ArticleView` & `JournalPreview`):** Clean typographic article reader with reading-time cues, structured essays, and seamless view transitions.
- **Atmospheric Motion Design (`AuroraBackground`, `CustomCursor`, `BeliefStatements`):** Purposeful animation built with `motion` and custom pointer dynamics.
- **Reader Engagement (`NewsletterCapture`, `ContactForm`, `AboutPage`):** Integrated editorial about flow, newsletter sign-up, and direct contact modal.

---

## Repository Structure

| Path | Purpose |
|---|---|
| `src/App.tsx` | Application shell, view switching (`home`, `article`, `about`), and loading calibration |
| `src/data/content.ts` | Structured editorial catalog (pillars, excerpts, reading times, essay bodies) |
| `src/components/Hero.tsx` & `AuroraBackground.tsx` | Landing hero and ambient aurora canvas |
| `src/components/PillarGrid.tsx` & `ArticleView.tsx` | Pillar navigation and long-form essay reader |
| `src/components/BeliefStatements.tsx` & `JournalPreview.tsx` | Core principles and journal showcase sections |
| `src/components/Navigation.tsx`, `Footer.tsx`, `ContactForm.tsx` | Navigation, footer, and reader contact flows |

---

## Tech Stack

- **Frontend:** React 19, TypeScript, Vite 6, Tailwind CSS v4, `motion`, `lucide-react`

---

## Run Locally

**Prerequisites:** Node.js (v20+)

1. Install dependencies:
   ```bash
   npm install
   ```
2. Run the development server (port `3000`):
   ```bash
   npm run dev
   ```
3. Type-check and build:
   ```bash
   npm run lint
   npm run build
   ```
