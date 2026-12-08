import { useId, useMemo, useState, type ReactNode } from "react";
import { Search } from "lucide-react";
import { motion } from "framer-motion";
import SectionHeading from "../ui/SectionHeading";
import { Reveal } from "../ui/motion";
import type { Project } from "../../types";
import ProjectGrid from "./ProjectGrid";

export interface ProjectFilter {
  label: string;
  test: (p: Project) => boolean;
}

interface Props {
  /** Mono label above the title. */
  label?: string;
  title: string;
  intro: ReactNode;
  projects: Project[];
  filters: ProjectFilter[];
  searchPlaceholder: string;
}

function matches(p: Project, query: string) {
  if (!query) return true;
  const haystack = [p.name, p.description, ...p.technologies].join(" ").toLowerCase();
  return query
    .toLowerCase()
    .split(/\s+/)
    .every((word) => haystack.includes(word));
}

/** Full listing page body shared by the Shopify and front-end project pages. */
export default function ProjectListing({ label = "Projects", title, intro, projects, filters, searchPlaceholder }: Props) {
  const [query, setQuery] = useState("");
  const [filterIndex, setFilterIndex] = useState(0);
  const searchId = useId();

  const visible = useMemo(
    () => projects.filter((p) => filters[filterIndex].test(p) && matches(p, query.trim())),
    [projects, filters, filterIndex, query],
  );

  const reset = () => {
    setQuery("");
    setFilterIndex(0);
  };

  return (
    <div className="container-x pt-12 pb-24 md:pt-20">
      <header>
        <SectionHeading id="listing-title" as="h1" index={String(projects.length).padStart(2, "0")} label={label} title={title} intro={intro} />
      </header>

      <Reveal
        delay={0.2}
        className="sticky top-16 z-30 mt-10 mb-12 flex flex-col gap-3 rounded-[var(--radius-card)] bg-canvas/90 p-2 shadow-[0_0_0_1px_var(--color-line),0_18px_40px_-28px_rgba(0,0,0,0.4)] backdrop-blur md:flex-row md:items-center md:justify-between"
      >
        <div role="group" aria-label="Filter projects" className="isolate flex flex-wrap gap-1">
          {filters.map((f, i) => {
            const count = projects.filter(f.test).length;
            const active = i === filterIndex;
            return (
              <button
                key={f.label}
                type="button"
                aria-pressed={active}
                onClick={() => setFilterIndex(i)}
                className={`btn btn-sm relative ${active ? "text-white" : "text-slate hover:text-ink"}`}
              >
                {active && (
                  <motion.span
                    layoutId="filter-pill"
                    className="absolute inset-0 -z-10 rounded-full bg-ink"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
                {f.label}
                <span
                  className={`rounded-full px-1.5 py-0.5 text-[0.75rem] ${active ? "bg-white text-black" : "bg-paper text-slate"}`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        <div className="relative md:w-80">
          <label htmlFor={searchId} className="sr-only">
            Search projects
          </label>
          <Search size={17} aria-hidden className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-slate" />
          <input
            id={searchId}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={searchPlaceholder}
            className="h-11 w-full rounded-full border border-line bg-paper pr-4 pl-10 text-[0.9375rem] placeholder:text-slate/80 focus:border-ink focus:outline-none"
          />
        </div>
      </Reveal>

      <p className="sr-only" aria-live="polite">
        {visible.length} {visible.length === 1 ? "project" : "projects"} shown
      </p>

      {visible.length > 0 ? (
        <ProjectGrid projects={visible} eagerCount={3} />
      ) : (
        <div className="skin-card skin-light px-6 py-16 text-center">
          <p className="font-display text-2xl font-semibold">No projects match “{query.trim() || filters[filterIndex].label}”.</p>
          <p className="mt-2 text-slate">Try a technology name such as Liquid, React or GraphQL, or clear the filters.</p>
          <button type="button" onClick={reset} className="btn btn-primary mt-6">
            Clear search and filters
          </button>
        </div>
      )}
    </div>
  );
}
