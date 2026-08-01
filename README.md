## Sarah Fix — Narrative Portfolio

This is a modern, single-page portfolio built with **Next.js (App Router)**, **React**, **TypeScript**, **Tailwind CSS**, and **Framer Motion**. It is designed to function as an interactive, narrative-style cover letter.

### Tech Stack

- **Framework**: Next.js (App Router, TypeScript)
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Theming**: `next-themes` (dark/light mode)

### Getting Started

1. Install dependencies:

```bash
npm install
```

2. Run the development server:

```bash
npm run dev
```

The site will be available at `http://localhost:3000`.

### Structure

- `app/layout.tsx` — Root layout, SEO metadata, theme provider, and header.
- `app/page.tsx` — Narrative single-page layout that composes all sections.
- `components/Header.tsx` — Top navigation with smooth scroll, theme toggle, and scroll progress.
- `components/Footer.tsx` — Minimal footer.
- `components/sections/*` — Individual sections:
  - `Hero` — Intro, key links, and hero visual.
  - `About` — Narrative statement of purpose.
  - `Projects` — Selected project cards.
  - `Writing` — Featured literature review highlight.
  - `Experience` — Timeline-style experience.
  - `Skills` — Categorized skills grid.
  - `Contact` — Links and contact entry points.

### Assets to Add

Place the following files in the `public` folder to fully enable all links:

- `sarah-fix.jpg` — Professional headshot for the hero section.
- `Sarah-Fix-Resume.pdf` — Resume PDF used by "Download Resume" and "Resume (PDF)" links.
- `Machine-Learning-and-AI-in-Financial-Market-Prediction-and-Trading.pdf` — Featured literature review for the Writing section.

### Customization

- Update metadata in `app/layout.tsx` (title, description, `metadataBase`, Open Graph data).
- Adjust project content in `components/sections/Projects.tsx`.
- Update experience entries in `components/sections/Experience.tsx`.
- Modify skills lists in `components/sections/Skills.tsx`.

### Accessibility & Performance

- Uses semantic HTML (sections, headings, lists, buttons/links).
- Supports dark and light themes with accessible contrast.
- Uses subtle motion with Framer Motion and prefers small, composable components for fast loading.

