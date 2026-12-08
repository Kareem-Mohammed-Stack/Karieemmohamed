import { skillGroups } from "../../data/skills";

export default function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-title" className="bg-band py-20 md:py-28">
      <div className="container-x">
        <div className="max-w-2xl">
          <h2 id="skills-title" className="text-4xl font-bold md:text-5xl">
            FRONT-END DEVELOPMENT
          </h2>
          <p className="mt-4 text-lg text-slate">
            Everything I work with, Shopify included. Only what shows up in my public code.
          </p>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {skillGroups.map((group) => (
            <div
              key={group.title}
              className="rounded-[var(--radius-frame)] border border-raised bg-canvas p-6 shadow-[0_1px_2px_rgba(16,24,40,0.05)] md:p-8"
            >
              <h3 className="flex items-center gap-2.5 text-xl font-bold">
                <span className="size-2 rounded-full bg-accent" aria-hidden />
                {group.title}
              </h3>
              <p className="mt-1.5 text-slate">{group.summary}</p>
              <ul className="mt-5 flex flex-wrap gap-2">
                {group.skills.map((s) => (
                  <li key={s} className="chip">
                    {s}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
