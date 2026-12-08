import { motion } from "framer-motion";
import { Code, LayoutTemplate, PackageSearch, Wrench, type LucideIcon } from "lucide-react";
import { processSteps, services } from "../../data/services";
import SectionHeading from "../ui/SectionHeading";
import { TiltCard } from "../ui/motion";
import { ease } from "../ui/tokens";
import { SKINS } from "../ui/tokens";

const icons: LucideIcon[] = [LayoutTemplate, Wrench, PackageSearch, Code];

export default function Services() {
  return (
    <section id="services" aria-labelledby="services-title" className="relative overflow-hidden py-20 md:py-28">
      <div className="container-x">
        <SectionHeading
          id="services-title"
          index="05"
          label="Services"
          title="What I can take on"
          intro="Work on new Shopify themes and on stores that already exist, plus front-end builds outside Shopify."
        />

        <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((s, i) => {
            const Icon = icons[i % icons.length];
            const skin = SKINS[i % SKINS.length];
            return (
              <motion.li
                key={s.title}
                className="[perspective:1200px]"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6, ease, delay: i * 0.06 }}
              >
                <TiltCard intensity={0.5} className="h-full">
                  <div className={`skin-card ${skin} group flex h-full flex-col overflow-hidden p-6`}>
                    <span className="skin-chip relative grid size-11 place-items-center rounded-xl">
                      <Icon size={20} aria-hidden />
                    </span>
                    <h3 className="relative mt-6 text-xl leading-tight font-extrabold tracking-tight">{s.title}</h3>
                    <p className="skin-sub relative mt-3 text-[0.95rem]">{s.description}</p>
                  </div>
                </TiltCard>
              </motion.li>
            );
          })}
        </ul>

        {/* Process */}
        <motion.div
          className="skin-dark skin-card relative mt-16 overflow-hidden p-8 md:p-12"
          initial={{ opacity: 0, y: 40, scale: 0.98 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.8, ease }}
        >
          <div className="relative flex flex-wrap items-end justify-between gap-4">
            <div>
                            <h3 className="text-3xl font-extrabold tracking-tight md:text-4xl">How a Shopify job runs</h3>
            </div>
            <p className="max-w-xs text-sm text-white/60">Nothing reaches the live theme until you approve the preview.</p>
          </div>

          <ol className="relative mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
            {/* Progress line that draws across the steps */}
            <motion.span
              aria-hidden
              className="absolute top-6 right-[12%] left-6 hidden h-px origin-left bg-gradient-to-r from-white via-white/50 to-white/10 lg:block"
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 1.6, ease, delay: 0.3 }}
            />
            {processSteps.map((step, i) => (
              <motion.li
                key={step.title}
                className="relative"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 0.6, ease, delay: 0.4 + i * 0.25 }}
              >
                <motion.span
                  className={`relative grid size-12 place-items-center rounded-full text-sm font-bold tabular-nums ${
                    i === processSteps.length - 1 ? "bg-black text-white ring-1 ring-white" : "bg-white text-ink"
                  }`}
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ type: "spring", stiffness: 260, damping: 14, delay: 0.5 + i * 0.25 }}
                >
                  {i + 1}
                </motion.span>
                <h4 className="mt-5 font-display text-xl font-bold">{step.title}</h4>
                <p className="mt-2 text-white/65">{step.description}</p>
              </motion.li>
            ))}
          </ol>
        </motion.div>
      </div>
    </section>
  );
}
