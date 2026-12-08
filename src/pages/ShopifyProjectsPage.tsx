import { shopifyProjects } from "../data/shopifyProjects";
import { usePageMeta } from "../hooks/usePageMeta";
import ProjectListing, { type ProjectFilter } from "../components/projects/ProjectListing";
import { isPublicLive } from "../lib/projects";

const filters: ProjectFilter[] = [
  { label: "All", test: () => true },
  { label: "With a live site", test: (p) => Boolean(p.liveDemoUrl) },
  { label: "Theme source", test: (p) => !p.liveDemoUrl },
];

export default function ShopifyProjectsPage() {
  const live = shopifyProjects.filter(isPublicLive).length;
  usePageMeta(
    "Shopify projects",
    `${shopifyProjects.length} Shopify theme projects by Kareem Mohamed, ${live} of them live storefronts. Liquid, Online Store 2.0, Admin API and Shopify CLI.`,
  );

  return (
    <ProjectListing
      label="Shopify work"
      title="Shopify projects"
      intro={
        <p>
          {shopifyProjects.length} theme repositories, {live} of them public storefronts you can visit. Each card shows a
          screenshot of the live store; themes without a public store show the size of the theme instead.
        </p>
      }
      projects={shopifyProjects}
      filters={filters}
      searchPlaceholder="Search by store or technology"
    />
  );
}
