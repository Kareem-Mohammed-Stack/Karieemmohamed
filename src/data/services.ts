export interface Service {
  title: string;
  description: string;
}

export const services: Service[] = [
  {
    title: "Custom Shopify themes",
    description:
      "New sections, blocks and templates on Online Store 2.0, with settings your team can edit in the theme editor without touching code.",
  },
  {
    title: "Theme fixes and features",
    description:
      "Cart drawer, variant picker, product and collection page changes, navigation and responsive bugs, on the theme you already have.",
  },
  {
    title: "Catalogue and store setup",
    description:
      "Collections, menus and product data created or cleaned up in bulk through the Admin API instead of by hand.",
  },
  {
    title: "Front-end builds",
    description: "React and TypeScript interfaces with routing, forms and API integration, styled with Tailwind CSS.",
  },
];

export interface ProcessStep {
  title: string;
  description: string;
}

export const processSteps: ProcessStep[] = [
  {
    title: "Read the theme",
    description: "I go through the existing sections, snippets and settings before changing anything.",
  },
  {
    title: "Build on a copy",
    description: "Work happens in an unpublished theme with Shopify CLI, never on the live one.",
  },
  {
    title: "Check it",
    description: "Desktop and mobile review, Theme Check, and the cart and variant flows tested by hand.",
  },
  {
    title: "Publish with you",
    description: "You review the preview link and approve before anything goes live.",
  },
];
