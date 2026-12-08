import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, ExternalLink, Lock } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import type { Project } from "../../types";
import { hostOf, projectImage } from "../../lib/projects";
import { Shine, TiltCard } from "../ui/motion";
import { SKINS } from "../ui/tokens";

interface Props {
  project: Project;
  /** Position in the list, used to pick the skin. */
  index?: number;
  /** Above-the-fold cards load eagerly; the rest lazy-load. */
  eager?: boolean;
}

/**
 * Shared card for Shopify and front-end projects. Everything it shows
 * (status, password, links) comes from the project data.
 */
export default function ProjectCard({ project, index = 0, eager = false }: Props) {
  const image = projectImage(project.image);
  const host = hostOf(project.liveDemoUrl);
  const repoPath = project.githubUrl?.replace("https://github.com/", "github.com/");
  const skin = SKINS[index % SKINS.length];
  const [hover, setHover] = useState(false);

  return (
    <TiltCard intensity={0.45} className="h-full">
      <article
        className={`skin-card ${skin} group flex h-full flex-col overflow-hidden p-3`}
        onPointerEnter={() => setHover(true)}
        onPointerLeave={() => setHover(false)}
      >

        <div className="relative flex items-center justify-between px-2 pt-1 pb-3 text-xs font-semibold">
          <span className="skin-sub">
            {project.developmentStatus === "live"
              ? "Live store"
              : project.developmentStatus === "in-development"
                ? "In development"
                : "Source on GitHub"}
          </span>
          <span className="skin-chip px-2.5 py-1 text-xs">{project.category === "shopify" ? "Shopify" : "Front-end"}</span>
        </div>

        {/* Mini browser window */}
        <div className="skin-frame relative overflow-hidden rounded-[1.05rem]">
          <div className="flex items-center gap-1.5 px-3 py-2" aria-hidden>
            <span className="size-2 rounded-full bg-current opacity-30" />
            <span className="size-2 rounded-full bg-current opacity-30" />
            <span className="size-2 rounded-full bg-current opacity-30" />
            <span className="skin-sub ml-2 min-w-0 truncate text-[0.72rem]">{host ?? repoPath ?? "Preview"}</span>
          </div>
          <div className="relative aspect-[16/10] overflow-hidden bg-paper">
            {image ? (
              <motion.img
                src={image}
                alt={`Screenshot of ${project.name}`}
                loading={eager ? "eager" : "lazy"}
                decoding="async"
                width={1000}
                height={625}
                draggable={false}
                className="absolute inset-0 size-full object-cover"
                // On hover the screenshot pans like a live preview, as the active fan card does.
                animate={hover ? { objectPosition: "50% 100%", scale: 1.06 } : { objectPosition: "50% 0%", scale: 1 }}
                transition={{ duration: hover ? 3.2 : 0.7, ease: "easeInOut" }}
              />
            ) : project.themeStats ? (
              <ThemeStatsPanel project={project} />
            ) : (
              <div className="flex size-full items-center justify-center font-display text-5xl font-bold text-slate/30">
                {project.name.slice(0, 2)}
              </div>
            )}
            {hover && <Shine repeat={false} />}
          </div>
        </div>

        <div className="relative flex flex-1 flex-col px-2 pt-5 pb-2">
          <div className="flex items-start justify-between gap-3">
            <h3 className="text-2xl font-extrabold tracking-tight">{project.name}</h3>
            <motion.span
              aria-hidden
              className="skin-chip grid size-9 shrink-0 place-items-center"
              animate={{ rotate: hover ? 0 : -45, scale: hover ? 1.08 : 1 }}
              transition={{ type: "spring", stiffness: 260, damping: 18 }}
            >
              <ArrowUpRight className="size-[1.05rem]" />
            </motion.span>
          </div>
          {project.requiresPassword && project.displayPassword && (
            <PasswordBadge password={project.displayPassword} />
          )}
          <p className="skin-sub mt-2 text-[0.975rem]">{project.description}</p>

          <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Technologies">
            {project.technologies.map((t) => (
              <li key={t} className="skin-chip px-2.5 py-1 text-[0.8rem]">
                {t}
              </li>
            ))}
          </ul>

          {project.baseTheme && <p className="skin-sub mt-3 text-sm">Base theme: {project.baseTheme}</p>}

          <div className="mt-auto flex flex-wrap gap-2 pt-5">
            {project.liveDemoUrl && (
              <a
                href={project.liveDemoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`btn btn-sm ${skin === "skin-dark" ? "btn-light" : "btn-primary"}`}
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
                className="btn btn-skin btn-sm"
                aria-label={`GitHub repository for ${project.name} (opens in a new tab)`}
              >
                <FaGithub size={15} aria-hidden />
                GitHub repository
              </a>
            )}
            {!project.liveDemoUrl && !project.githubUrl && (
              <p className="skin-sub text-sm">Links for this project aren’t public yet.</p>
            )}
          </div>
        </div>
      </article>
    </TiltCard>
  );
}

/** Shown only for stores whose password is approved for public display. */
function PasswordBadge({ password }: { password: string }) {
  return (
    <span className="skin-chip mt-2 inline-flex w-fit items-center gap-1.5 px-2.5 py-1 text-[0.6875rem] leading-none font-bold tracking-[0.06em] uppercase">
      <Lock size={12} aria-hidden />
      Password:
      <code className="rounded bg-white/90 px-1.5 py-0.5 font-mono text-[0.8125rem] tracking-normal text-ink normal-case">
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
    <div className="absolute inset-0 flex flex-col justify-between overflow-hidden bg-[linear-gradient(160deg,#262626_0%,#050505_100%)] p-5 text-white sm:p-6">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.12] [background-image:linear-gradient(rgba(255,255,255,.6)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.6)_1px,transparent_1px)] [background-size:1.6rem_1.6rem]"
      />
      <div className="relative">
        <p className="font-display text-lg font-semibold">{project.name} theme</p>
        <p className="mt-1 text-sm text-white/60">
          {project.liveDemoUrl ? "Screenshot not available yet" : "No public storefront linked"}
        </p>
      </div>
      <dl className="relative grid grid-cols-3 gap-3">
        {rows.map((r) => (
          <div key={r.label}>
            <dt className="text-xs text-white/60">{r.label}</dt>
            <dd className="font-display text-3xl font-black text-white tabular-nums sm:text-4xl">{r.value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
