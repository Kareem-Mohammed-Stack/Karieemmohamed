import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { ease } from "./tokens";

interface Props {
  id: string;
  /** Kept for call-site compatibility; not rendered. */
  index?: string;
  label: string;
  title: string;
  intro?: ReactNode;
  dark?: boolean;
  as?: "h1" | "h2";
  className?: string;
}

/**
 * Section header used across the site: a short dot label,
 * a big title that rises word by word, and an optional intro line.
 */
export default function SectionHeading({ id, label, title, intro, dark = false, as = "h2", className = "" }: Props) {
  const Heading = as;
  const words = title.split(" ");

  return (
    <motion.div
      className={`max-w-3xl ${className}`}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.4 }}
      variants={{ hidden: {}, show: { transition: { staggerChildren: 0.06 } } }}
    >
      <motion.p
        className={`eyebrow flex items-center gap-2 ${dark ? "text-white/70" : "text-ink"}`}
        variants={{ hidden: { opacity: 0 }, show: { opacity: 1, transition: { duration: 0.6, ease } } }}
      >
        <span aria-hidden className={`size-2 rounded-full ${dark ? "bg-white" : "bg-ink"}`} />
        <span>{label}</span>
      </motion.p>

      <Heading
        id={id}
        className={`mt-5 text-[clamp(2.2rem,5vw,3.5rem)] font-extrabold tracking-[-0.03em] ${dark ? "text-white" : "text-ink"}`}
      >
        <span className="sr-only">{title}</span>
        <span aria-hidden>
          {words.map((w, i) => (
            <span key={i}>
              <span className="inline-block overflow-hidden pb-[0.08em] align-bottom">
                <motion.span
                  className="inline-block"
                  variants={{
                    hidden: { y: "105%" },
                    show: { y: 0, transition: { duration: 0.7, ease } },
                  }}
                >
                  {w}
                </motion.span>
              </span>
              {i < words.length - 1 && " "}
            </span>
          ))}
        </span>
      </Heading>

      {intro && (
        <motion.div
          className={`mt-5 max-w-2xl text-lg ${dark ? "text-white/65" : "text-slate"}`}
          variants={{ hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0, transition: { duration: 0.7, ease } } }}
        >
          {intro}
        </motion.div>
      )}
    </motion.div>
  );
}
