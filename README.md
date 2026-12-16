# Syed Zaki Ul Hassan - Portfolio

[Live portfolio](https://zaki-portfolio-ruddy.vercel.app/) · [GitHub](https://github.com/SyedZaki03) · [LinkedIn](https://www.linkedin.com/in/syedzakiulhassan)

A personal portfolio for an AI & Full-Stack Developer. The site is built with
React and Vite and includes interactive Three.js scenes, responsive sections,
and a persistent dark/light theme.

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

## Static deployment

Deploy the project with a static host that supports Vite. Use `npm run build`
as the build command and `dist` as the output directory. The portfolio uses
in-page anchor navigation on the homepage and builds the ACINA case study as a
separate static page at `/projects/acina/`. Both HTML entries are included in
the Vite production build.
