import { Link } from "react-router-dom";
import type { Project } from "../../types";
import { featured } from "../../lib/projects";
import ProjectGrid from "./ProjectGrid";

interface Props {
  id: string;
  title: string;
  intro: string;
  projects: Project[];
  viewAllTo: string;
  viewAllLabel: string;
}

/** Homepage block: the first 3 featured projects plus a link to the full list. */
export default function ProjectShowcase({ id, title, intro, projects, viewAllTo, viewAllLabel }: Props) {
  const shown = featured(projects, 3);

  return (
    <section id={id} aria-labelledby={`${id}-title`} className="py-20 md:py-28">
      <div className="container-x">
        <div className="mb-12 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <h2 id={`${id}-title`} className="text-4xl font-bold md:text-5xl">
              {title}
            </h2>
            <p className="mt-4 text-lg text-slate">{intro}</p>
          </div>
          <Link to={viewAllTo} className="btn btn-ghost shrink-0 self-start md:self-auto">
            {viewAllLabel} ({projects.length})
          </Link>
        </div>
        <ProjectGrid projects={shown} />
      </div>
    </section>
  );
}
