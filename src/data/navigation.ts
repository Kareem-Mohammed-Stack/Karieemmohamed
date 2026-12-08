export interface NavItem {
  label: string;
  to: string;
}

export const navItems: NavItem[] = [
  { label: "Home", to: "/" },
  { label: "Shopify projects", to: "/shopify-projects" },
  { label: "Front-end projects", to: "/frontend-projects" },
  { label: "Skills", to: "/#skills" },
  { label: "About", to: "/#about" },
  { label: "Contact", to: "/#contact" },
];
