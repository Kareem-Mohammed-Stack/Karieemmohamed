import { ExternalLink, Lock } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import type { Project } from "../../types";
import { hostOf, projectImage } from "../../lib/projects";
import BrowserFrame from "./BrowserFrame";

interface Props {
  project: Project;
  /** Above-the-fold cards load eagerly; the rest lazy-load. */
  eager?: boolean;
}

/**
 * Shared card for Shopify and front-end projects. Everything it shows
 * (status, password, links) comes from the project data.
 */
export default function ProjectCard({ project, eager = false }: Props) {
  const image = projectImage(project.image);
  const host = hostOf(project.liveDemoUrl);
  const repoPath = project.githubUrl?.replace("https://github.com/", "github.com/");

  return (
    <article className="group flex h-full flex-col rounded-[calc(var(--radius-frame)+8px)] bg-canvas p-3 shadow-[0_1px_2px_rgba(16,24,40,0.05)] ring-1 ring-raised transition-[box-shadow,transform] duration-200 hover:-translate-y-0.5 hover:shadow-[0_22px_44px_-26px_rgba(16,24,40,0.35)] hover:ring-accent/60 motion-reduce:hover:translate-y-0">
      <BrowserFrame address={host ?? repoPath ?? "Preview"}>
        <div className="relative aspect-[16/10] overflow-hidden bg-canvas">
          {image ? (
            <img
              src={image}
              alt={`Screenshot of ${project.name}`}
              loading={eager ? "eager" : "lazy"}
              decoding="async"
              width={1000}
              height={625}
              className="size-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.015]"
            />
          ) : project.themeStats ? (
            <ThemeStatsPanel project={project} />
          ) : (
            <div className="flex size-full items-center justify-center font-display text-5xl font-bold text-slate/30">
              {project.name.slice(0, 2)}
            </div>
          )}
        </div>
      </BrowserFrame>

      <div className="flex flex-1 flex-col px-2 pt-5 pb-2">
        <div className="flex flex-wrap items-start justify-between gap-x-3 gap-y-2">
          <h3 className="text-2xl font-bold">{project.name}</h3>
          {project.requiresPassword && project.displayPassword && (
            <PasswordBadge password={project.displayPassword} />
          )}
        </div>
        <p className="mt-2 text-[0.975rem] text-slate">{project.description}</p>

        <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Technologies">
          {project.technologies.map((t) => (
            <li key={t} className="chip">
              {t}
            </li>
          ))}
        </ul>

        {project.baseTheme && (
          <p className="mt-3 text-sm text-slate">Base theme: {project.baseTheme}</p>
        )}

        <div className="mt-auto flex flex-wrap gap-2 pt-5">
          {project.liveDemoUrl && (
            <a
              href={project.liveDemoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary btn-sm"
              aria-label={`Live demo of ${project.name} (opens in a new tab)`}
            >
              <ExternalLink size={15} aria-hidden />
              Live demo
            </a>
          )}
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-ghost btn-sm"
              aria-label={`GitHub repository for ${project.name} (opens in a new tab)`}
            >
              <FaGithub size={15} aria-hidden />
              GitHub repository
            </a>
          )}
          {!project.liveDemoUrl && !project.githubUrl && (
            <p className="text-sm text-slate">Links for this project aren’t public yet.</p>
          )}
        </div>
      </div>
    </article>
  );
}

/** Shown only for stores whose password is approved for public display. */
function PasswordBadge({ password }: { password: string }) {
  return (
    <span className="mt-1 inline-flex shrink-0 items-center gap-1.5 rounded-full bg-paper px-2.5 py-1 text-[0.6875rem] font-bold uppercase leading-none tracking-[0.06em] text-ink ring-1 ring-raised">
      <Lock size={12} aria-hidden />
      Password:
      <code className="rounded bg-accent-soft px-1.5 py-0.5 font-mono text-[0.8125rem] normal-case tracking-normal text-accent-strong">
        {password}
      </code>
    </span>
  );
}

/** Stands in for a screenshot when a theme has no public storefront. */
function ThemeStatsPanel({ project }: { project: Project }) {
  const stats = project.themeStats!;
  const rows = [
    { label: "sections", value: stats.sections },
    { label: "snippets", value: stats.snippets },
    { label: "templates", value: stats.templates },
  ].filter((r) => r.value > 0);

  return (
    <div className="flex size-full flex-col justify-between bg-[radial-gradient(120%_90%_at_100%_0%,var(--color-accent-soft),transparent_60%)] bg-band p-5 sm:p-6">
      <div>
        <p className="font-display text-lg font-semibold">{project.name} theme</p>
        <p className="mt-1 text-sm text-slate">
          {project.liveDemoUrl ? "Screenshot not available yet" : "No public storefront linked"}
        </p>
      </div>
      <dl className="grid grid-cols-3 gap-3">
        {rows.map((r) => (
          <div key={r.label}>
            <dt className="text-sm text-slate">{r.label}/</dt>
            <dd className="font-display text-3xl font-bold tabular-nums text-accent-strong sm:text-4xl">{r.value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
