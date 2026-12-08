import { ArrowUpRight } from "lucide-react";
import { shopifyProjects } from "../../data/shopifyProjects";
import { hostOf, isPublicLive } from "../../lib/projects";
import { LiveDot, Reveal } from "../ui/motion";

/** Every public live storefront, listed by its real domain. Password-protected stores are left out. */
export default function LiveStores() {
  const live = shopifyProjects.filter(isPublicLive);
  // Repeat the list so one copy always fills the track; the second copy makes the loop seamless.
  const reps = Math.max(1, Math.ceil(8 / Math.max(live.length, 1)));
  const track = Array.from({ length: reps }, () => live).flat();

  const Pill = ({ p, hidden }: { p: (typeof live)[number]; hidden?: boolean }) => (
    <a
      href={p.liveDemoUrl}
      target="_blank"
      rel="noopener noreferrer"
      tabIndex={hidden ? -1 : undefined}
      aria-label={hidden ? undefined : `${hostOf(p.liveDemoUrl)} — ${p.name} storefront (opens in a new tab)`}
      className="group/pill skin-glass inline-flex shrink-0 items-center gap-3 rounded-full py-2.5 pr-3 pl-4 ring-1 ring-white/10 transition-colors hover:bg-white hover:text-black"
    >
      <LiveDot className="size-2" />
      <span className="font-display text-xl font-bold tracking-tight whitespace-nowrap md:text-2xl">
        {hostOf(p.liveDemoUrl)}
      </span>
      <span className="grid size-7 place-items-center rounded-full bg-white/10 transition-transform duration-300 group-hover/pill:rotate-45 group-hover/pill:bg-black/10">
        <ArrowUpRight size={15} aria-hidden />
      </span>
    </a>
  );

  return (
    <section aria-labelledby="live-title" className="relative overflow-hidden bg-ink py-12 text-white md:py-14">
      <Reveal className="container-x relative flex flex-wrap items-center justify-between gap-4">
        <h2 id="live-title" className="flex items-center gap-3 text-xl font-bold">
          <LiveDot />
          Live right now
        </h2>
        <p className="text-sm text-white/55">{live.length} public storefronts. Hover to pause, click to visit.</p>
      </Reveal>

      {/* Accessible static list for screen readers and keyboard users */}
      <ul className="sr-only focus-within:not-sr-only focus-within:px-5 focus-within:relative focus-within:mt-6 focus-within:flex focus-within:flex-wrap focus-within:gap-3">
        {live.map((p) => (
          <li key={p.id}>
            <Pill p={p} />
          </li>
        ))}
      </ul>

      <div
        aria-hidden
        className="group relative mt-8 flex overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]"
      >
        <div
          className="flex w-max animate-marquee group-hover:[animation-play-state:paused] motion-reduce:animate-none"
          style={{ ["--marquee-duration" as string]: `${track.length * 5}s` }}
        >
          {[0, 1].map((copy) => (
            <div key={copy} className="flex shrink-0 gap-3 pr-3">
              {track.map((p, i) => (
                <Pill key={`${copy}-${i}`} p={p} hidden />
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
