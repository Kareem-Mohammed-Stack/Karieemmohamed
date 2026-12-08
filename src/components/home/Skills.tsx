import { motion } from "framer-motion";
import { Code2, Palette, ShoppingBag, Wrench, type LucideIcon } from "lucide-react";
import { skillGroups } from "../../data/skills";
import SectionHeading from "../ui/SectionHeading";
import { TiltCard } from "../ui/motion";
import { ease } from "../ui/tokens";

// Bento layout: Shopify is the largest card, on the white outlined skin.
const layout: Record<string, { skin: string; span: string; icon: LucideIcon }> = {
  "Frontend core": { skin: "skin-light", span: "lg:col-span-5", icon: Code2 },
  "Styling & UI": { skin: "skin-glass", span: "lg:col-span-5", icon: Palette },
  "Shopify development": { skin: "skin-accent", span: "lg:col-span-7 lg:row-span-2", icon: ShoppingBag },
  "Tools & workflow": { skin: "skin-glass", span: "lg:col-span-12", icon: Wrench },
};

export default function Skills() {
  // Shopify card goes in the right column next to the two smaller cards.
  const order = ["Shopify development", "Frontend core", "Styling & UI", "Tools & workflow"];
  const groups = order
    .map((t) => skillGroups.find((g) => g.title === t))
    .filter((g): g is (typeof skillGroups)[number] => Boolean(g));
  // Any group not in the layout map still renders.
  skillGroups.forEach((g) => !order.includes(g.title) && groups.push(g));

  return (
    <section
      id="skills"
      aria-labelledby="skills-title"
      className="relative overflow-hidden bg-ink py-20 text-white md:py-28"
    >

      <div className="container-x relative">
        <SectionHeading
          id="skills-title"
          index="04"
          label="Skills"
          title="Front-end development"
          intro="Everything I work with, Shopify included. Only what shows up in my public code."
          dark
        />

        <div className="mt-14 grid gap-5 lg:grid-cols-12 lg:grid-flow-dense">
          {groups.map((group, gi) => {
            const conf = layout[group.title] ?? { skin: "skin-glass", span: "lg:col-span-6", icon: Code2 };
            const Icon = conf.icon;
            const big = conf.span.includes("row-span-2");
            const right = group.title === "Shopify development";
            return (
              <motion.div
                key={group.title}
                className={`${conf.span} ${right ? "lg:col-start-6" : ""} [perspective:1200px]`}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.8, ease, delay: gi * 0.08 }}
              >
                <TiltCard intensity={big ? 0.25 : 0.4} className="h-full">
                  <div
                    className={`skin-card ${conf.skin} group flex h-full flex-col overflow-hidden p-6 md:p-8 ${
                      conf.skin === "skin-glass" ? "backdrop-blur-sm" : ""
                    }`}
                  >
                    <div className="relative flex items-start justify-between gap-4">
                      <div>
                        <h3 className="text-2xl font-extrabold tracking-tight md:text-3xl">{group.title}</h3>
                      </div>
                      <motion.span
                        className="skin-chip grid size-12 shrink-0 place-items-center"
                        
                      >
                        <Icon size={22} aria-hidden />
                      </motion.span>
                    </div>
                    <p className="skin-sub relative mt-2 max-w-md">{group.summary}</p>

                    <motion.ul
                      className="relative mt-6 flex flex-wrap gap-2"
                      initial="hidden"
                      whileInView="show"
                      viewport={{ once: true, amount: 0.3 }}
                      variants={{ hidden: {}, show: { transition: { staggerChildren: 0.025, delayChildren: 0.25 } } }}
                    >
                      {group.skills.map((s) => (
                        <motion.li
                          key={s}
                          className={`skin-chip cursor-default px-3 py-1.5 text-[0.85rem] transition-colors ${
                            conf.skin === "skin-glass" ? "hover:bg-white hover:text-black" : "hover:bg-ink hover:text-white"
                          }`}
                          variants={{
                            hidden: { opacity: 0 },
                            show: { opacity: 1, transition: { duration: 0.3 } },
                          }}
                        >
                          {s}
                        </motion.li>
                      ))}
                    </motion.ul>
                  </div>
                </TiltCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
