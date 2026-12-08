import type { Project } from "../types";

/**
 * Front-end projects.
 *
 * To add a project: append an object below, drop its screenshot into
 * src/assets/projects/ and set `image` to the file name. Omit links that
 * don't exist. `liveDemoUrl` is the deployed site, never the repository.
 * `featured: true` puts it on the homepage (first 3, in order).
 * `developmentStatus`: "live", "in-development" or "source-only".
 */
const GH = "https://github.com/Kareem-Mohammed-Stack";

export const frontendProjects: Project[] = [
  {
    id: "coconara-offer",
    name: "Coconara coupon sign-up",
    category: "frontend",
    developmentStatus: "source-only",
    description:
      "Arabic, right-to-left landing page where customers register a scratch-card coupon code with their name and phone. Built with the Next.js App Router and server actions; each code is stored once in a Postgres database through Drizzle ORM.",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Drizzle ORM", "Neon Postgres"],
    image: "coconara-offer.jpg",
    githubUrl: `${GH}/coconara-offer`,
    featured: true,
  },
  {
    id: "freshcart",
    name: "FreshCart",
    category: "frontend",
    developmentStatus: "live",
    description:
      "E-commerce single-page app with sign-up and sign-in, product browsing, search, filters and a cart, backed by a REST API. Forms are validated with Formik and Yup.",
    technologies: ["React", "React Router", "Tailwind CSS", "Axios", "Formik + Yup"],
    image: "freshcart.jpg",
    githubUrl: `${GH}/Ecommerce`,
    liveDemoUrl: "https://kareem-mohammed-stack.github.io/Ecommerce/",
    featured: true,
  },
  {
    id: "foodiezone",
    name: "FoodieZone",
    category: "frontend",
    developmentStatus: "live",
    description:
      "Recipe explorer that pulls meals from TheMealDB API, with browsing by category and region and search by name or first letter.",
    technologies: ["JavaScript", "Bootstrap", "REST API", "HTML & CSS"],
    image: "foodiezone.jpg",
    githubUrl: `${GH}/FoodieZone`,
    liveDemoUrl: "https://kareem-mohammed-stack.github.io/FoodieZone/",
    featured: true,
  },
  {
    id: "mealify-login",
    name: "Mealify Login System",
    category: "frontend",
    developmentStatus: "live",
    description:
      "Sign-up and log-in flow with client-side validation and accounts kept in localStorage, styled over an illustrated background.",
    technologies: ["JavaScript", "HTML & CSS", "localStorage", "Form validation"],
    image: "mealify.jpg",
    githubUrl: `${GH}/Mealify-Login-System`,
    liveDemoUrl: "https://kareem-mohammed-stack.github.io/Mealify-Login-System/",
  },
  {
    id: "smart-login",
    name: "Smart Login System",
    category: "frontend",
    developmentStatus: "live",
    description:
      "Three-page authentication flow (log in, sign up, welcome) in plain JavaScript with localStorage persistence.",
    technologies: ["JavaScript", "HTML & CSS", "localStorage"],
    image: "smart-login.jpg",
    githubUrl: `${GH}/Log-In-js`,
    liveDemoUrl: "https://kareem-mohammed-stack.github.io/Log-In-js/",
  },
  {
    id: "start-framework",
    name: "Start Framework",
    category: "frontend",
    developmentStatus: "live",
    description:
      "One-page portfolio layout rebuilt as React components with React Router and Bootstrap.",
    technologies: ["React", "React Router", "Bootstrap"],
    image: "start-framework.jpg",
    githubUrl: `${GH}/FramWorkApp`,
    liveDemoUrl: "https://kareem-mohammed-stack.github.io/FramWorkApp/",
  },
  {
    id: "shoppy-dashboard",
    name: "Shoppy dashboard",
    category: "frontend",
    developmentStatus: "source-only",
    description:
      "Admin dashboard UI with KPI cards, revenue charts and a sidebar for orders, employees, customers, calendar and kanban.",
    technologies: ["TypeScript", "Vite", "Charts"],
    image: "shoppy-dashboard.jpg",
  },
];
