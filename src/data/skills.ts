import type { SkillGroup } from "../types";
import { shopifyProjects } from "./shopifyProjects";
import { frontendProjects } from "./frontendProjects";

// One skills section. Every entry is backed by code in a public repository.
// Left out on purpose because no project uses them yet: SCSS, Shopify metaobjects, Storefront API.
export const skillGroups: SkillGroup[] = [
  {
    title: "Frontend core",
    summary: `Languages and frameworks used across ${frontendProjects.length} front-end projects.`,
    skills: [
      "HTML5",
      "CSS3",
      "JavaScript (ES6+)",
      "TypeScript",
      "React",
      "Next.js (App Router)",
      "React Router",
      "Context API",
      "jQuery",
    ],
  },
  {
    title: "Styling & UI",
    summary: "Layouts that hold up from phone to desktop, in left-to-right and right-to-left.",
    skills: [
      "Tailwind CSS",
      "Bootstrap",
      "Responsive web design",
      "RTL layouts",
      "CSS animations",
      "Framer Motion",
      "Component-based UI",
      "Form validation (Formik & Yup)",
    ],
  },
  {
    title: "Shopify development",
    summary: `Online Store 2.0 themes customised and maintained across ${shopifyProjects.length} repositories.`,
    skills: [
      "Shopify Liquid",
      "Theme development",
      "Online Store 2.0",
      "Sections & blocks",
      "Snippets",
      "JSON templates",
      "Theme schema & settings",
      "Metafields",
      "Admin API",
      "Admin GraphQL API",
      "Custom product pages",
      "Product landing templates",
      "Collection pages",
      "Cart drawer & AJAX Cart API",
      "Variant selection",
      "Product filtering",
      "Predictive search",
      "Mega menus",
      "Third-party app blocks",
      "3D product section (Three.js)",
    ],
  },
  {
    title: "Tools & workflow",
    summary: "How the work gets built, checked and shipped.",
    skills: [
      "Git",
      "GitHub",
      "VS Code",
      "Shopify CLI",
      "Theme Check",
      "Vite",
      "REST APIs",
      "API integration (Axios)",
      "Server actions",
      "Drizzle ORM & Postgres",
      "Node.js & Python scripts",
      "Technical SEO (structured data, meta tags)",
      "Responsive images & lazy loading",
      "GitHub Pages & Vercel",
    ],
  },
];
