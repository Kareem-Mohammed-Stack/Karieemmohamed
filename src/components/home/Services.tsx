import { processSteps, services } from "../../data/services";

export default function Services() {
  return (
    <section id="services" aria-labelledby="services-title" className="py-20 md:py-28">
      <div className="container-x">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
          <div>
            <h2 id="services-title" className="text-4xl font-bold md:text-5xl">
              What I can take on
            </h2>
            <p className="mt-4 max-w-md text-lg text-slate">
              Work on new Shopify themes and on stores that already exist, plus front-end builds outside Shopify.
            </p>
          </div>
          <ul className="grid gap-x-10 gap-y-10 sm:grid-cols-2">
            {services.map((s) => (
              <li key={s.title} className="border-t-2 border-accent pt-5">
                <h3 className="text-2xl font-bold">{s.title}</h3>
                <p className="mt-3 text-slate">{s.description}</p>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-20 rounded-[var(--radius-frame)] bg-ink p-8 text-white md:p-12">
          <h3 className="text-3xl font-bold">How a Shopify job runs</h3>
          <ol className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {processSteps.map((step, i) => (
              <li key={step.title}>
                <span className="font-display text-5xl font-extrabold text-accent/30 tabular-nums" aria-hidden>
                  {i + 1}
                </span>
                <h4 className="mt-3 font-display text-xl font-semibold">{step.title}</h4>
                <p className="mt-2 text-white/70">{step.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
