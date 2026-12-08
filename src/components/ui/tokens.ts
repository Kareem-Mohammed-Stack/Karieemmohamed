import type { Variants } from "framer-motion";

/** Shared easing used everywhere on the site (same curve as the hero). */
export const ease = [0.22, 1, 0.36, 1] as const;

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease } },
};

/** The three card faces of the hero fan, cycled in the same order. */
export const SKINS = ["skin-dark", "skin-accent", "skin-light"] as const;
