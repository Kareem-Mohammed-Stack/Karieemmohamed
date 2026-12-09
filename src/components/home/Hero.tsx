import { Link } from "react-router-dom";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { profile } from "../../data/profile";
import { shopifyProjects } from "../../data/shopifyProjects";
import { frontendProjects } from "../../data/frontendProjects";
import { isPublicLive } from "../../lib/projects";
import ProjectFan, { type FanItem } from "./ProjectFan";

const ease = [0.22, 1, 0.36, 1] as const;
const WORD = "PORTFOLIO".split("");

// Plus markers scattered like registration marks (percent positions).
const marks = [
  [30, 2], [68, 2], [30, 74], [68, 74],
];

export default function Hero() {
  // Every project with a live site: public Shopify stores first, then password-protected
  // stores, then front-end apps. Each card links to its site.
  const withSite = shopifyProjects.filter((p) => p.liveDemoUrl);
  const shopify = [...withSite.filter(isPublicLive), ...withSite.filter((p) => !isPublicLive(p))];
  const frontend = frontendProjects.filter((p) => p.liveDemoUrl);
  const items: FanItem[] = [
    { kind: "me" },
    ...[...shopify, ...frontend].map((project) => ({ kind: "project" as const, project })),
  ];
  const liveCount = shopifyProjects.filter(isPublicLive).length;

  // Pointer parallax: the outline layer and the bar drift against the cursor.
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 80, damping: 18 });
  const sy = useSpring(my, { stiffness: 80, damping: 18 });
  const outlineX = useTransform(sx, (v) => v * -18);
  const outlineY = useTransform(sy, (v) => v * -10);
  const solidX = useTransform(sx, (v) => v * 8);
  const barX = useTransform(sx, (v) => v * 14);

  return (
    <section
      aria-labelledby="hero-title"
      className="relative overflow-hidden bg-[radial-gradient(ellipse_at_top,_#fff_0%,_var(--color-band)_55%,_var(--color-paper)_100%)] pt-8 pb-14 md:pt-12 md:pb-20"
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse") return;
        const r = e.currentTarget.getBoundingClientRect();
        mx.set((e.clientX - r.left) / r.width - 0.5);
        my.set((e.clientY - r.top) / r.height - 0.5);
      }}
      onPointerLeave={() => {
        mx.set(0);
        my.set(0);
      }}
    >
      <div className="container-x relative">
        {marks.map(([l, t], i) => (
          <motion.span
            key={i}
            aria-hidden
            className="pointer-events-none absolute text-lg leading-none font-light text-slate/50"
            style={{ left: `${l}%`, top: `${t}%` }}
            initial={{ opacity: 0, rotate: -90 }}
            animate={{ opacity: 1, rotate: 0 }}
            transition={{ duration: 0.8, delay: 0.2 + i * 0.05, ease }}
          >
            +
          </motion.span>
        ))}

        {/* Top row */}
        <div className="relative z-10 flex items-start justify-between">
          <motion.p
            className="text-sm leading-tight font-black tracking-[0.18em] uppercase md:text-base"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, ease }}
          >
            Welcome
            <br />
            to my
          </motion.p>
          <motion.div
            aria-hidden
            className="grid size-10 place-items-center rounded-full border-2 border-ink md:size-12"
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ type: "spring", stiffness: 160, damping: 14, delay: 0.3 }}
          >
            <motion.span
              className="block size-3 rounded-full bg-ink md:size-4"
              animate={{ scaleY: [1, 1, 0.1, 1, 1] }}
              transition={{ duration: 4, repeat: Infinity, times: [0, 0.45, 0.5, 0.55, 1] }}
            />
          </motion.div>
        </div>

        {/* Title block */}
        <div className="relative mt-4 md:mt-2">
          <motion.div
            aria-hidden
            className="absolute top-[-1.5rem] bottom-[-3.5rem] left-1/2 w-[22%] max-w-[11rem] -translate-x-1/2 origin-bottom bg-[#dcdcdc] md:top-[-3rem]"
            style={{ x: barX }}
            initial={{ scaleY: 0 }}
            animate={{ scaleY: 1 }}
            transition={{ duration: 1, delay: 0.15, ease }}
          />

          {/* Decorative arrows flanking the title */}
          {[-1, 1].map((dir) => (
            <motion.span
              key={dir}
              aria-hidden
              className={`absolute top-1/2 hidden size-0 -translate-y-1/2 border-y-[7px] border-y-transparent md:block ${
                dir < 0 ? "left-0 border-l-[10px] border-l-ink" : "right-0 border-r-[10px] border-r-ink"
              }`}
              animate={{ x: [0, dir * -6, 0] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
            />
          ))}

          <h1 id="hero-title" className="relative text-center">
            <span className="sr-only">
              {profile.name} — Shopify &amp; front-end developer portfolio
            </span>
            {/* Outline echo */}
            <motion.span
              aria-hidden
              className="pointer-events-none absolute inset-x-0 top-[0.32em] block text-[clamp(2.6rem,13vw,10.5rem)] leading-[0.85] font-black tracking-[-0.04em] text-transparent [-webkit-text-stroke:1.5px_var(--color-ink)]"
              style={{ x: outlineX, y: outlineY, skewX: -8 }}
              initial={{ opacity: 0, clipPath: "inset(0 100% 0 0)" }}
              animate={{ opacity: 0.9, clipPath: "inset(0 0% 0 0)" }}
              transition={{ duration: 1, delay: 0.6, ease }}
            >
              PORTFOLIO
            </motion.span>
            {/* Solid layer, letter by letter */}
            <motion.span
              aria-hidden
              className="relative block overflow-hidden pb-[0.06em] text-[clamp(2.6rem,13vw,10.5rem)] leading-[0.85] font-black tracking-[-0.04em] text-ink"
              style={{ x: solidX }}
            >
              {WORD.map((ch, i) => (
                <motion.span
                  key={i}
                  className="inline-block"
                  initial={{ y: "110%", rotate: 8 }}
                  animate={{ y: 0, rotate: 0 }}
                  transition={{ duration: 0.9, delay: 0.25 + i * 0.05, ease }}
                  whileHover={{ y: "-12%", color: "var(--color-slate)" }}
                >
                  {ch}
                </motion.span>
              ))}
            </motion.span>
          </h1>
        </div>

        {/* Meta row */}
        <motion.div
          className="relative z-10 mt-[clamp(2rem,6vw,4.5rem)] flex items-end justify-between gap-4 text-[0.7rem] font-bold tracking-[0.2em] uppercase md:text-xs"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.9, ease }}
        >
          <span>{profile.name}</span>
          <span className="hidden text-slate sm:inline">{liveCount} stores live now</span>
          <span className="text-right">Shopify &amp; front-end developer</span>
        </motion.div>
      </div>

      {/* Card fan */}
      <div className="relative mt-6 md:mt-8">
        <ProjectFan items={items} />
      </div>

      <motion.div
        className="container-x mt-8 flex flex-wrap justify-center gap-3"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 1.4, ease }}
      >
        <Link to="/shopify-projects" className="btn btn-primary">
          See Shopify projects
        </Link>
        <Link to="/#contact" className="btn btn-ghost">
          Get in touch
        </Link>
        <a href={profile.cvUrl} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
          View CV
        </a>
      </motion.div>
    </section>
  );
}
