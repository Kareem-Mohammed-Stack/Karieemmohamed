import { shopifyProjects } from "../../data/shopifyProjects";
import { isPublicLive } from "../../lib/projects";
import ProjectShowcase from "./ProjectShowcase";

export default function ShopifyProjects() {
  const live = shopifyProjects.filter(isPublicLive).length;
  return (
    <ProjectShowcase
      id="shopify"
      title="Shopify work"
      intro={`Shopify stores built on Online Store 2.0 themes, ${live} of them public storefronts. Each card links to the store and to its theme source on GitHub.`}
      projects={shopifyProjects}
      viewAllTo="/shopify-projects"
      viewAllLabel="View all Shopify projects"
    />
  );
}
