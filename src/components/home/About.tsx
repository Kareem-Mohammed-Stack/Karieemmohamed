import { profile } from "../../data/profile";
import { shopifyProjects } from "../../data/shopifyProjects";
import { frontendProjects } from "../../data/frontendProjects";
import { isPublicLive } from "../../lib/projects";

export default function About() {
  const live = shopifyProjects.filter(isPublicLive).length;

  const facts = [
    { term: "Live Shopify storefronts", value: String(live) },
    { term: "Shopify theme repositories", value: String(shopifyProjects.length) },
    { term: "Front-end projects", value: String(frontendProjects.length) },
  ];

  return (
    <section id="about" aria-labelledby="about-title" className="border-t border-line py-20 md:py-28">
      <div className="container-x grid gap-12 lg:grid-cols-[1.5fr_1fr] lg:gap-20">
        <div className="max-w-2xl">
          <h2 id="about-title" className="text-4xl font-bold md:text-5xl">
            About
          </h2>
          <div className="mt-6 space-y-5 text-lg text-slate">
            <p>
              I started as a front-end developer, building React and JavaScript apps against real APIs, and completed a
              front-end development diploma along the way. That work is still here, in the front-end projects.
            </p>
            <p>
              Most of what I build now is Shopify. Most stores start from the Beauty theme by LuminTheme, an Online Store 2.0 theme, which I customise for each
              store: the header and mega menu, the cart drawer, product and collection templates, and the campaign
              sections on the homepage. When a catalogue needs restructuring, I script it against the Admin API rather
              than editing products one by one.
            </p>
            <p>
              I keep every theme in Git, work on unpublished copies with Shopify CLI, and don’t publish anything a store
              owner hasn’t approved.
            </p>
          </div>
        </div>

        <div className="lg:pt-20">
          <dl className="divide-y divide-line border-y border-line">
            {facts.map((f) => (
              <div key={f.term} className="flex items-baseline justify-between gap-6 py-5">
                <dt className="text-slate">{f.term}</dt>
                <dd className="font-display text-4xl font-bold tabular-nums">{f.value}</dd>
              </div>
            ))}
            <div className="flex items-baseline justify-between gap-6 py-5">
              <dt className="text-slate">Credentials</dt>
              <dd>
                <a href={profile.diplomaUrl} target="_blank" rel="noopener noreferrer" className="link-underline font-medium">
                  Front-end development diploma
                </a>
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}
