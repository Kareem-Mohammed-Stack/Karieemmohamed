import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { copyFileSync, mkdirSync } from "node:fs";
import { resolve } from "node:path";

// Client-side routes. Each gets its own index.html in the build so that
// GitHub Pages serves deep links with a 200 instead of falling back to 404.
const ROUTES = ["shopify-projects", "frontend-projects"];

function githubPagesRoutes(): Plugin {
  return {
    name: "github-pages-routes",
    apply: "build",
    closeBundle() {
      const dist = resolve(__dirname, "dist");
      const index = resolve(dist, "index.html");
      for (const route of ROUTES) {
        mkdirSync(resolve(dist, route), { recursive: true });
        copyFileSync(index, resolve(dist, route, "index.html"));
      }
      // Unknown paths still boot the app, which renders its own not-found page.
      copyFileSync(index, resolve(dist, "404.html"));
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), githubPagesRoutes()],
  base: "/Karieemmohamed/",
});
