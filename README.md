# Syed Zaki Ul Hassan - Portfolio

[Live portfolio](https://zaki-portfolio-ruddy.vercel.app/) · [GitHub](https://github.com/SyedZaki03) · [LinkedIn](https://www.linkedin.com/in/syedzakiulhassan)

A personal portfolio for an AI & Full-Stack Developer. The site uses React,
Vite, CSS, Framer Motion, and Three.js, with responsive sections and a
persistent dark/light theme. The homepage contains project cards and links to
three statically rendered case-study entry pages.

## Project pages

- **ACINA** — academic contract-assistance project using PDF text extraction,
  BERT-based classification, MongoDB persistence, and Groq-powered chat.
- **JARVIS** — local-first Windows AI assistant with an Ollama model layer,
  FastAPI backend, developer/computer tools, and approval-gated actions.
- **Car Rental System** — MERN learning project with vehicle browsing,
  time-slot bookings, user booking history, and admin-facing vehicle
  management.

The case-study descriptions are based on the corresponding public project
repositories. Optional capabilities and repository limitations are identified
on their pages rather than presented as verified outcomes.

## Project structure

```text
projects/
  acina/index.html
  jarvis/index.html
  car-rental/index.html
src/
  components/       # Homepage sections and shared navigation/project artwork
  context/          # Persistent light/dark theme
  data/             # Project cards and case-study content
  pages/            # ACINA page and shared JARVIS/Car Rental case-study page
  acina-main.jsx
  project-case-study-main.jsx
```

## Requirements

- Node.js `^20.19.0` or `>=22.12.0`, plus npm

## Local development

```sh
npm ci
npm run dev
```

## Checks

```sh
npm run lint
npm run build
npm run preview
```

The production build is written to `dist/`.

## Vite and Vercel deployment

Use `npm run build` as the build command and `dist` as the output directory.
The Vite multi-page build includes the homepage and all three project entry
pages. A post-build React prerender step renders each page into its existing
HTML root; the browser hydrates that markup with `hydrateRoot`. `vercel.json`
rewrites the slashless project URLs to their corresponding static HTML files;
directory index files also serve the trailing-slash URLs.

Each project HTML entry contains its own title, description, canonical URL,
Open Graph and Twitter metadata, and JSON-LD before JavaScript runs. The
sitemap is in `public/sitemap.xml`; crawler permissions and its sitemap
reference are in `public/robots.txt`.
