<div align="center">
  <img src="assets/banner.jpg" alt="The Always Becoming — Systems Thinking, Mental Models & Intentional Living" width="100%" />

  <br /><br />

  [![React 19](https://img.shields.io/badge/React-19-20232A?style=flat-square&logo=react&logoColor=61DAFB)](https://react.dev/)
  [![TypeScript](https://img.shields.io/badge/TypeScript-5.8-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
  [![Motion](https://img.shields.io/badge/Motion-Animated%20UI-F59E0B?style=flat-square)](https://motion.dev/)
  [![Gemini AI](https://img.shields.io/badge/Gemini%20AI-Google%20GenAI-8E75B2?style=flat-square&logo=googlegemini&logoColor=white)](https://ai.google.dev/)
</div>

# The Always Becoming

> *Depth over noise. Systems over shortcuts.*

**The Always Becoming** is an editorial knowledge platform dedicated to lifelong learning, systems thinking, mental models, leadership, and intentional living—built with React 19, TypeScript, Motion, Tailwind CSS v4, and server-side Gemini AI capabilities.

---

## Editorial Pillars & Experience

- **Foundational Pillars (`PillarGrid` & `content.ts`):** Curated long-form essays across three core themes—**BUILD** (*Systems Beat Motivation*), **THINK** (*The Models That Shape Decisions*: First Principles & Second-Order Thinking), and **CREATE** (*Writing as a Thinking Tool*).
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
- **Backend / AI:** Express, `@google/genai`, `esbuild`

---

## Run Locally

**Prerequisites:** Node.js (v20+)

1. Install dependencies:
   ```bash
   npm install
   ```
2. Configure environment variables (copy `.env.example` to `.env.local` or `.env`):
   ```env
   GEMINI_API_KEY="your-gemini-api-key"
   ```
3. Run the development server (port `3000`):
   ```bash
   npm run dev
   ```
4. Type-check and build:
   ```bash
   npm run lint
   npm run build
   ```
