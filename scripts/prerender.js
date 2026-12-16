import { readFile, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";
import React from "react";
import { renderToString } from "react-dom/server";
import { createServer } from "vite";

const projectRoot = fileURLToPath(new URL("../", import.meta.url));
const pages = [
  { name: "home", route: "/", file: "index.html" },
  { name: "acina", route: "/projects/acina", file: "projects/acina/index.html" },
  { name: "jarvis", route: "/projects/jarvis", file: "projects/jarvis/index.html" },
  {
    name: "carRental",
    route: "/projects/car-rental",
    file: "projects/car-rental/index.html",
  },
];

const vite = await createServer({
  root: projectRoot,
  server: { middlewareMode: true },
  appType: "custom",
});

try {
  const { getPrerenderedPage } = await vite.ssrLoadModule("/src/prerender.jsx");

  for (const page of pages) {
    const outputPath = resolve(projectRoot, "dist", page.file);
    const html = await readFile(outputPath, "utf8");
    const rootElementPattern = /<div id="root"([^>]*)><\/div>/;

    if (!rootElementPattern.test(html)) {
      throw new Error(`Could not find the React root in ${page.file}.`);
    }

    const renderedPage = renderToString(getPrerenderedPage(page.name));
    const prerenderedHtml = html.replace(
      rootElementPattern,
      (_match, attributes) =>
        `<div id="root"${attributes}>${renderedPage}</div>`
    );

    await writeFile(outputPath, prerenderedHtml);
    console.log(`Prerendered ${page.route}`);
  }
} finally {
  await vite.close();
}
