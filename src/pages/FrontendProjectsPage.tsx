import { frontendProjects } from "../data/frontendProjects";
import { usePageMeta } from "../hooks/usePageMeta";
import ProjectListing, { type ProjectFilter } from "../components/projects/ProjectListing";

const usesReact = (p: { technologies: string[] }) =>
  p.technologies.includes("React") || p.technologies.includes("Next.js");

const filters: ProjectFilter[] = [
  { label: "All", test: () => true },
  { label: "React & Next.js", test: usesReact },
  { label: "JavaScript", test: (p) => !usesReact(p) && p.technologies.includes("JavaScript") },
];

export default function FrontendProjectsPage() {
  usePageMeta(
    "Front-end projects",
    "Front-end projects by Kareem Mohamed: Next.js, React and JavaScript apps with REST APIs, routing, form validation and responsive layouts.",
  );

  return (
    <ProjectListing
      label="Front-end work"
      title="Front-end projects"
      intro={
        <p>
          Next.js, React and plain-JavaScript work, each with its source on GitHub and a live demo where one is deployed.
        </p>
      }
      projects={frontendProjects}
      filters={filters}
      searchPlaceholder="Search by project or technology"
    />
  );
}
