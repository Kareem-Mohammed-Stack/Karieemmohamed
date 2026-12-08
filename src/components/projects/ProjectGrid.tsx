import type { Project } from "../../types";
import ProjectCard from "./ProjectCard";

export default function ProjectGrid({ projects, eagerCount = 0 }: { projects: Project[]; eagerCount?: number }) {
  return (
    <ul className="grid grid-cols-1 gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
      {projects.map((p, i) => (
        <li key={p.id}>
          <ProjectCard project={p} eager={i < eagerCount} />
        </li>
      ))}
    </ul>
  );
}
