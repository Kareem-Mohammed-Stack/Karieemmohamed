import { useId, useMemo, useState, type ReactNode } from "react";
import { Search } from "lucide-react";
import type { Project } from "../../types";
import ProjectGrid from "./ProjectGrid";

export interface ProjectFilter {
  label: string;
  test: (p: Project) => boolean;
}

interface Props {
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
export default function ProjectListing({ title, intro, projects, filters, searchPlaceholder }: Props) {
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
      <header className="max-w-3xl">
        <h1 className="text-5xl font-extrabold md:text-6xl">{title}</h1>
        <div className="mt-5 text-lg text-slate">{intro}</div>
      </header>

      <div className="mt-10 mb-12 flex flex-col gap-4 border-y border-line py-4 md:flex-row md:items-center md:justify-between">
        <div role="group" aria-label="Filter projects" className="flex flex-wrap gap-2">
          {filters.map((f, i) => {
            const count = projects.filter(f.test).length;
            const active = i === filterIndex;
            return (
              <button
                key={f.label}
                type="button"
                aria-pressed={active}
                onClick={() => setFilterIndex(i)}
                className={`btn btn-sm ${active ? "btn-primary" : "btn-ghost"}`}
              >
                {f.label}
                <span className={active ? "text-black/60" : "text-slate"}>{count}</span>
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
            className="h-11 w-full rounded-full border border-line bg-paper pr-4 pl-10 text-[0.9375rem] placeholder:text-slate/80 focus:border-accent focus:outline-none"
          />
        </div>
      </div>

      <p className="sr-only" aria-live="polite">
        {visible.length} {visible.length === 1 ? "project" : "projects"} shown
      </p>

      {visible.length > 0 ? (
        <ProjectGrid projects={visible} eagerCount={3} />
      ) : (
        <div className="rounded-[var(--radius-frame)] border border-dashed border-line px-6 py-16 text-center">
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
