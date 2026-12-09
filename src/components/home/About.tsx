import { motion } from "framer-motion";
import { ArrowUpRight, FileText } from "lucide-react";
import diplomaThumb from "../../assets/diploma.jpg";
import { profile } from "../../data/profile";
import { shopifyProjects } from "../../data/shopifyProjects";
import { frontendProjects } from "../../data/frontendProjects";
import { isPublicLive } from "../../lib/projects";
import SectionHeading from "../ui/SectionHeading";
import { CountUp, Reveal, Stagger, StaggerItem, TiltCard } from "../ui/motion";
import { ease } from "../ui/tokens";
import { SKINS } from "../ui/tokens";

export default function About() {
  const live = shopifyProjects.filter(isPublicLive).length;

  const facts = [
    { term: "Live Shopify storefronts", value: live },
    { term: "Shopify theme repositories", value: shopifyProjects.length },
    { term: "Front-end projects", value: frontendProjects.length },
  ];

  return (
    <section id="about" aria-labelledby="about-title" className="relative overflow-hidden bg-band py-20 md:py-28">
      <div className="container-x relative grid gap-14 lg:grid-cols-[1.35fr_1fr] lg:gap-16">
        <div>
          <SectionHeading id="about-title" index="06" label="About me" title="A bit about me" />
          <Stagger className="mt-8 max-w-2xl space-y-5 text-lg text-slate" gap={0.12}>
            <StaggerItem>
              <p>
                I started as a front-end developer, building React and JavaScript apps against real APIs, and completed
                a front-end development diploma along the way. That work is still here, in the front-end projects.
              </p>
            </StaggerItem>
            <StaggerItem>
              <p>
                Most of what I build now is <strong className="font-semibold text-ink">Shopify</strong>. Most stores
                start from the Beauty theme by LuminTheme, an Online Store 2.0 theme, which I customise for each store:
                the header and mega menu, the cart drawer, product and collection templates, and the campaign sections on
                the homepage. When a catalogue needs restructuring, I script it against the Admin API rather than
                editing products one by one.
              </p>
            </StaggerItem>
            <StaggerItem>
              <p>
                I keep every theme in Git, work on unpublished copies with Shopify CLI, and don’t publish anything a
                store owner hasn’t approved.
              </p>
            </StaggerItem>
          </Stagger>
        </div>

        <div className="flex flex-col gap-4 lg:pt-8">
          <dl className="grid gap-4 sm:grid-cols-3 lg:grid-cols-1">
            {facts.map((f, i) => (
              <motion.div
                key={f.term}
                className="[perspective:1200px]"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.8, ease, delay: i * 0.1 }}
              >
                <TiltCard intensity={0.4}>
                  <div
                    className={`skin-card ${SKINS[i % SKINS.length]} flex items-end justify-between gap-4 overflow-hidden p-6`}
                  >
                    <dt className="skin-sub max-w-[10rem] text-sm leading-snug">
                                            {f.term}
                    </dt>
                    <dd className="font-display text-5xl leading-none font-extrabold tracking-tight tabular-nums">
                      <CountUp value={f.value} />
                    </dd>
                  </div>
                </TiltCard>
              </motion.div>
            ))}
          </dl>

          <Reveal delay={0.3}>
            <a
              href={profile.diplomaUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Front-end development diploma, PDF (opens in a new tab)"
              className="group skin-card skin-light flex items-center gap-4 p-3 pr-5"
            >
              {/* Small preview of the certificate PDF */}
              <span className="relative w-28 shrink-0 overflow-hidden rounded-xl bg-white shadow-[0_0_0_1px_rgb(0_0_0/0.08),0_10px_24px_-14px_rgb(0_0_0/0.45)] transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:-rotate-2 sm:w-36">
                <img
                  src={diplomaThumb}
                  alt=""
                  width={640}
                  height={454}
                  loading="lazy"
                  decoding="async"
                  className="block aspect-[640/454] w-full object-cover"
                />
                <span className="absolute right-1 bottom-1 rounded bg-ink px-1 py-px text-[0.6rem] font-bold tracking-wide text-white">
                  PDF
                </span>
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-sm text-slate">Credentials</span>
                <span className="block font-semibold leading-snug">Front-end development diploma</span>
                <span className="mt-1 flex items-center gap-1.5 text-sm text-slate">
                  <FileText size={14} aria-hidden />
                  Route IT Training Center · July 2025
                </span>
              </span>
              <span className="grid size-9 shrink-0 place-items-center rounded-full bg-ink/5 transition-transform duration-300 group-hover:rotate-45">
                <ArrowUpRight size={16} aria-hidden />
              </span>
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
