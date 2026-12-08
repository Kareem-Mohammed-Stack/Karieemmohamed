import { shopifyProjects } from "../../data/shopifyProjects";
import { hostOf, isPublicLive } from "../../lib/projects";

/** Every public live storefront, listed by its real domain. Password-protected stores are left out. */
export default function LiveStores() {
  const live = shopifyProjects.filter(isPublicLive);

  return (
    <section aria-labelledby="live-title" className="border-y border-line bg-band py-12 md:py-14">
      <div className="container-x grid gap-6 md:grid-cols-[13rem_1fr] md:gap-10">
        <h2 id="live-title" className="text-xl font-bold md:pt-1.5">
          <span className="mr-2 inline-block size-2.5 rounded-full bg-accent align-middle" aria-hidden />
          Live right now
        </h2>
        <ul className="flex flex-wrap gap-x-7 gap-y-3">
          {live.map((p) => (
            <li key={p.id}>
              <a
                href={p.liveDemoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="link-underline font-display text-2xl font-semibold tracking-tight md:text-[1.75rem]"
                aria-label={`${hostOf(p.liveDemoUrl)} — ${p.name} storefront (opens in a new tab)`}
              >
                {hostOf(p.liveDemoUrl)}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
