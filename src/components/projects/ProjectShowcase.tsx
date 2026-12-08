import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import type { Project } from "../../types";
import { featured } from "../../lib/projects";
import SectionHeading from "../ui/SectionHeading";
import { Reveal } from "../ui/motion";
import ProjectGrid from "./ProjectGrid";

interface Props {
  id: string;
  index: string;
  label: string;
  title: string;
  intro: string;
  projects: Project[];
  viewAllTo: string;
  viewAllLabel: string;
  className?: string;
}

/** Homepage block: the first 3 featured projects plus a link to the full list. */
export default function ProjectShowcase({
  id,
  index,
  label,
  title,
  intro,
  projects,
  viewAllTo,
  viewAllLabel,
  className = "",
}: Props) {
  const shown = featured(projects, 3);

  return (
    <section id={id} aria-labelledby={`${id}-title`} className={`relative py-20 md:py-28 ${className}`}>
      <div className="container-x">
        <div className="mb-14 flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <SectionHeading id={`${id}-title`} index={index} label={label} title={title} intro={intro} />
          <Reveal delay={0.2} className="shrink-0">
            <Link to={viewAllTo} className="group btn btn-dark">
              {viewAllLabel}
              <span className="text-white/60">({projects.length})</span>
              <ArrowRight size={16} aria-hidden className="transition-transform group-hover:translate-x-1" />
            </Link>
          </Reveal>
        </div>
        <ProjectGrid projects={shown} />
      </div>
    </section>
  );
}
