import type { Project } from "../types";

// Every image in src/assets/projects is bundled and fingerprinted by Vite.
// Projects reference them by file name, so adding a screenshot needs no import.
const images = import.meta.glob<string>("../assets/projects/*.{jpg,jpeg,png,webp,avif}", {
  eager: true,
  import: "default",
});

export function projectImage(file?: string): string | undefined {
  if (!file) return undefined;
  return images[`../assets/projects/${file}`];
}

export function featured(projects: Project[], count = 3): Project[] {
  const picked = projects.filter((p) => p.featured);
  // Fall back to the first projects if fewer than `count` are marked featured.
  return (picked.length >= count ? picked : [...picked, ...projects.filter((p) => !p.featured)]).slice(
    0,
    count,
  );
}

export function hostOf(url?: string): string | undefined {
  if (!url) return undefined;
  try {
    return new URL(url).host.replace(/^www\./, "");
  } catch {
    return undefined;
  }
}

/** A public site anyone can open right now (no password page). */
export function isPublicLive(p: Project): boolean {
  return p.developmentStatus === "live" && Boolean(p.liveDemoUrl);
}
