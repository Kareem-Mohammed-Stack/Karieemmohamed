# Kareem Mohamed — Portfolio

Shopify & front-end developer portfolio. React 19, TypeScript, Vite, Tailwind CSS v4, React Router.
Deployed to GitHub Pages at `https://kareem-mohammed-stack.github.io/Karieemmohamed/`.

## Commands

```bash
npm run dev      # local dev server
npm run build    # production build into dist/
npm run preview  # serve dist/ at http://localhost:4173/Karieemmohamed/
```

## Adding a project

All content lives in `src/data/`. No component changes are needed.

1. Save a screenshot (about 1000px wide, JPEG) in `src/assets/projects/`.
2. Add an entry to `src/data/shopifyProjects.ts` or `src/data/frontendProjects.ts`:

```ts
{
  id: "my-store",                 // unique
  name: "My Store",
  category: "shopify",            // or "frontend"
  description: "One or two sentences on what it is and what you built.",
  technologies: ["Liquid", "Metafields"],
  image: "my-store.jpg",          // optional: file name in src/assets/projects
  githubUrl: "https://github.com/…", // optional: "GitHub repository" button
  liveDemoUrl: "https://…",       // optional: "Live demo" button (the site, never the repo)
  featured: true,                 // optional: homepage shows the first 3 featured, in array order
  developmentStatus: "live",      // "live" | "in-development" | "source-only" (internal, never shown)
  requiresPassword: true,         // optional: store is behind a password page
  displayPassword: "…",           // optional: password badge, only if approved for public display
  baseTheme: "Beauty by LuminTheme", // optional, Shopify only
}
```

Only stores with `developmentStatus: "live"` count as live and appear in the hero and the
"Live right now" list. Status is never displayed on cards.

A Shopify project without a screenshot can set `themeStats: { sections, snippets, templates }`,
which is shown in place of the image.

Other data: `skills.ts`, `services.ts` (services + process), `profile.ts` (contact, CV, socials),
`navigation.ts`.

## Routing on GitHub Pages

`vite.config.ts` sets `base: "/Karieemmohamed/"`. After building, a small plugin copies
`index.html` to `dist/shopify-projects/`, `dist/frontend-projects/` and `dist/404.html`, so deep
links load directly. When adding a new route, add it to `ROUTES` in `vite.config.ts`.
