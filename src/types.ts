export type ProjectCategory = "shopify" | "frontend";

/**
 * Where a project stands.
 * - live: public site anyone can open.
 * - in-development: site exists but is not launched (often behind a Shopify password page).
 * - source-only: code is on GitHub; no public site is linked.
 */
export type DevelopmentStatus = "live" | "in-development" | "source-only";

export interface ThemeStats {
  sections: number;
  snippets: number;
  templates: number;
}

export interface Project {
  /** Unique, URL-safe id. */
  id: string;
  name: string;
  category: ProjectCategory;
  /** One or two sentences: what it is and what was built. */
  description: string;
  technologies: string[];
  /** File name inside src/assets/projects/ (e.g. "divaura.jpg"). Optional. */
  image?: string;
  githubUrl?: string;
  /** The deployed site or Shopify storefront. Never a GitHub repository URL. */
  liveDemoUrl?: string;
  /** Featured projects appear on the homepage, in array order (first 3). */
  featured?: boolean;
  developmentStatus: DevelopmentStatus;
  /** True when the site shows a password page before the store. */
  requiresPassword?: boolean;
  /** Shown on the card only when set. Add it only for passwords you want public. */
  displayPassword?: string;
  /** Shopify only: the theme this store was built on, e.g. "Beauty by LuminTheme". */
  baseTheme?: string;
  /** Shopify only: theme file counts, shown when there is no screenshot. */
  themeStats?: ThemeStats;
}

export interface SkillGroup {
  title: string;
  summary: string;
  skills: string[];
}

export interface SocialLink {
  label: string;
  href: string;
  /** Shown as text next to the label, e.g. the handle or address. */
  display: string;
  icon: "github" | "linkedin" | "whatsapp" | "email";
}
