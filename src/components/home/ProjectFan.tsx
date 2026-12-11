import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import {
  AnimatePresence,
  motion,
  useInView,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import type { Project } from "../../types";
import { hostOf, projectImage } from "../../lib/projects";
import { profile } from "../../data/profile";

export type FanItem = { kind: "me" } | { kind: "project"; project: Project };

const STEP = 13; // degrees between neighbouring cards on the arc
const RADIUS = 950; // arc radius at scale 1
const CARD_W = 210; // card width at scale 1
const VISIBLE = 4; // cards shown each side of the active one
const AUTOPLAY_MS = 3600;

type Skin = { card: string; chip: string; frame: string; sub: string };
// Card skins cycle: black, white outlined, light gray.
const skins: Skin[] = [
  {
    card: "bg-[linear-gradient(160deg,#262626_0%,#0a0a0a_100%)] text-white ring-white/10",
    chip: "bg-white/10 text-white/85",
    frame: "bg-white/5 ring-white/10",
    sub: "text-white/55",
  },
  {
    card: "bg-white text-black ring-black/90",
    chip: "bg-black/10 text-black/80",
    frame: "bg-black/5 ring-black/10",
    sub: "text-black/55",
  },
  {
    card: "bg-[linear-gradient(160deg,#f7f7f7_0%,#e9e9e9_100%)] text-ink ring-black/5",
    chip: "bg-ink/5 text-ink/75",
    frame: "bg-ink/[0.03] ring-black/5",
    sub: "text-slate",
  },
];

function useElementWidth<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [width, setWidth] = useState(1150);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(([entry]) => setWidth(entry.contentRect.width));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  return [ref, width] as const;
}

export default function ProjectFan({ items }: { items: FanItem[] }) {
  const n = items.length;
  const [active, setActive] = useState(0);
  const [intro, setIntro] = useState(true);
  const [paused, setPaused] = useState(false);
  // Set while the pointer is swiping, so the swipe doesn't also open a card's link.
  const dragged = useRef(false);
  const reduce = useReducedMotion();
  const [wrapRef, width] = useElementWidth<HTMLDivElement>();
  const inView = useInView(wrapRef, { amount: 0.3 });
  const playing = !reduce && !paused && inView;

  const s = Math.min(1, Math.max(0.56, width / 1150));
  const cardW = CARD_W * s;
  const cardH = cardW * (4 / 3);
  const R = RADIUS * s;
  const top = 78 * s;
  const height = cardH * 1.62 + 38 * s;
  const dialR = 250 * s;

  // Whole-fan parallax: the arc leans toward the cursor in 3D.
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const fanRotY = useSpring(useTransform(px, (v) => v * 10), { stiffness: 70, damping: 16 });
  const fanRotX = useSpring(useTransform(py, (v) => v * -6), { stiffness: 70, damping: 16 });

  const go = useCallback((dir: number) => setActive((a) => (a + dir + n) % n), [n]);

  useEffect(() => {
    const t = setTimeout(() => setIntro(false), 1900);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    if (!playing) return;
    const id = setInterval(() => !document.hidden && go(1), AUTOPLAY_MS);
    return () => clearInterval(id);
  }, [playing, go, active]);

  const offsetOf = (i: number) => {
    let d = (i - active) % n;
    if (d > n / 2) d -= n;
    if (d < -n / 2) d += n;
    return d;
  };

  const current = items[active];
  const label = current.kind === "me" ? "Me" : current.project.name;

  return (
    <div
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => {
        setPaused(false);
        px.set(0);
        py.set(0);
      }}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      <motion.div
        ref={wrapRef}
        role="region"
        aria-roledescription="carousel"
        aria-label="Projects"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") go(1);
          if (e.key === "ArrowLeft") go(-1);
        }}
        onPointerMove={(e) => {
          if (e.pointerType !== "mouse") return;
          const r = e.currentTarget.getBoundingClientRect();
          px.set((e.clientX - r.left) / r.width - 0.5);
          py.set((e.clientY - r.top) / r.height - 0.5);
        }}
        onPointerDownCapture={() => {
          dragged.current = false;
        }}
        onPanStart={() => {
          dragged.current = true;
        }}
        onPanEnd={(_, info) => {
          if (info.offset.x < -40) go(1);
          else if (info.offset.x > 40) go(-1);
        }}
        className="relative w-full overflow-hidden outline-none [perspective:1400px]"
        style={{ height, touchAction: "pan-y" }}
      >
        {/* Rotating dial behind the fan */}
        <div
          aria-hidden
          className="pointer-events-none absolute left-1/2 -translate-x-1/2"
          style={{ top: top + cardH + 44 * s, width: dialR * 2, height: dialR * 2 }}
        >
          <motion.svg
            viewBox="0 0 500 500"
            className="size-full text-slate/60"
            animate={reduce ? undefined : { rotate: 360 }}
            transition={{ duration: 50, ease: "linear", repeat: Infinity }}
          >
            <defs>
              <path id="dial-path" d="M250,250 m-205,0 a205,205 0 1,1 410,0 a205,205 0 1,1 -410,0" />
            </defs>
            <circle cx="250" cy="250" r="240" fill="none" stroke="currentColor" strokeDasharray="2 8" />
            <circle cx="250" cy="250" r="170" fill="none" stroke="currentColor" strokeOpacity=".35" />
            <text fill="currentColor" fontSize="15" letterSpacing="6" fontWeight="600">
              <textPath href="#dial-path">
                PORTFOLIO · SHOPIFY · FRONT-END · PORTFOLIO · SHOPIFY · FRONT-END ·
              </textPath>
            </text>
          </motion.svg>
        </div>

        {/* Accent glow that sits under the active card */}
        <motion.div
          aria-hidden
          className="pointer-events-none absolute left-1/2 -translate-x-1/2 rounded-full bg-black/15 blur-3xl"
          style={{ top: top + cardH * 0.55, width: cardW * 1.5, height: cardH * 0.6 }}
          animate={reduce ? undefined : { opacity: [0.5, 0.9, 0.5], scale: [0.95, 1.08, 0.95] }}
          transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
        />

        {/* Active label: ▲ ME */}
        <div
          aria-hidden
          className="pointer-events-none absolute left-1/2 z-[60] flex -translate-x-1/2 flex-col items-center"
          style={{ top: top + cardH + 16 * s }}
        >
          <motion.span
            className="block size-0 border-x-[6px] border-b-[9px] border-x-transparent border-b-ink"
            animate={reduce ? undefined : { y: [0, -4, 0] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
          />
          <AnimatePresence mode="wait">
            <motion.span
              key={label}
              className="mt-1 flex overflow-hidden whitespace-nowrap text-sm font-extrabold uppercase tracking-[0.2em]"
            >
              {label.split("").map((ch, k) => (
                <motion.span
                  key={k}
                  className="inline-block"
                  initial={{ y: "100%", opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: "-100%", opacity: 0 }}
                  transition={{ duration: 0.3, delay: k * 0.025, ease: [0.22, 1, 0.36, 1] }}
                >
                  {ch === " " ? " " : ch}
                </motion.span>
              ))}
            </motion.span>
          </AnimatePresence>
        </div>

        {/* The fan: sways gently and leans toward the cursor */}
        <motion.div
          className="absolute inset-0 [transform-style:preserve-3d]"
          style={{ rotateX: fanRotX, rotateY: fanRotY, transformOrigin: `50% ${top + R}px` }}
          animate={reduce ? undefined : { rotate: [-1.2, 1.2] }}
          transition={{ duration: 6, repeat: Infinity, repeatType: "mirror", ease: "easeInOut" }}
        >
          {items.map((item, i) => {
            const d = offsetOf(i);
            const a = d * STEP;
            const rad = (a * Math.PI) / 180;
            const isActive = d === 0;
            const hidden = Math.abs(d) > VISIBLE;
            const x = R * Math.sin(rad);
            const y = R * (1 - Math.cos(rad)) + (isActive ? -22 * s : 0);
            const name = item.kind === "me" ? profile.name : item.project.name;
            const href = item.kind === "project" ? item.project.liveDemoUrl : undefined;

            const face = (
              /* Idle float, each card on its own phase */
              <motion.div
                className="size-full"
                animate={reduce ? undefined : { y: [0, -7 * s, 0] }}
                transition={{ duration: 3 + (i % 3) * 0.6, repeat: Infinity, ease: "easeInOut", delay: i * 0.27 }}
              >
                <TiltCard>
                  {item.kind === "me" ? (
                    <MeCard fontSize={cardW / 13} active={isActive} />
                  ) : (
                    <ProjectCardFace
                      project={item.project}
                      index={i}
                      total={n - 1}
                      fontSize={cardW / 13}
                      active={isActive}
                    />
                  )}
                </TiltCard>
              </motion.div>
            );

            return (
              <motion.div
                key={item.kind === "me" ? "me" : item.project.id}
                className="absolute left-1/2"
                style={{
                  top,
                  width: cardW,
                  height: cardH,
                  marginLeft: -cardW / 2,
                  zIndex: 50 - Math.abs(d) * 5,
                  pointerEvents: hidden ? "none" : "auto",
                }}
                initial={{ x: 0, y: height, rotate: 0, opacity: 0, scale: 0.7 }}
                animate={{
                  x,
                  y,
                  rotate: a,
                  scale: isActive ? 1.08 : 1 - Math.abs(d) * 0.025,
                  opacity: hidden ? 0 : 1,
                  filter: `brightness(${isActive ? 1 : 1 - Math.abs(d) * 0.05})`,
                }}
                transition={{
                  type: "spring",
                  stiffness: 120,
                  damping: 17,
                  mass: 0.9,
                  delay: intro ? 0.45 + Math.abs(d) * 0.09 : 0,
                }}
              >
                {href ? (
                  // Project cards open their site in a new tab and also come to the front.
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    tabIndex={-1}
                    draggable={false}
                    aria-label={`Visit ${name} (opens in a new tab)`}
                    className="block size-full cursor-pointer"
                    onClick={(e) => {
                      if (dragged.current) {
                        e.preventDefault();
                        return;
                      }
                      setActive(i);
                    }}
                  >
                    {face}
                  </a>
                ) : (
                  <button
                    type="button"
                    tabIndex={-1}
                    aria-label={isActive ? `${name} (current)` : `Show ${name}`}
                    className="block size-full cursor-pointer"
                    onClick={() => !isActive && setActive(i)}
                  >
                    {face}
                  </button>
                )}

                {/* Autoplay progress on the active card */}
                {isActive && playing && (
                  <motion.span
                    key={`p-${active}`}
                    aria-hidden
                    className="absolute inset-x-[18%] -top-[12px] h-[3px] origin-left rounded-full bg-ink/80"
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: AUTOPLAY_MS / 1000, ease: "linear" }}
                  />
                )}
              </motion.div>
            );
          })}
        </motion.div>
      </motion.div>

      {/* Controls + caption */}
      <div className="container-x mt-6 flex items-center justify-center gap-4 md:gap-6">
        <NavButton dir={-1} onClick={() => go(-1)} />
        <div aria-live="polite" className="min-h-[3.25rem] w-[min(30rem,62vw)] text-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, y: 8, filter: "blur(4px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0, y: -8, filter: "blur(4px)" }}
              transition={{ duration: 0.28 }}
            >
              <Caption item={current} />
            </motion.div>
          </AnimatePresence>
        </div>
        <NavButton dir={1} onClick={() => go(1)} />
      </div>
    </div>
  );
}

function NavButton({ dir, onClick }: { dir: 1 | -1; onClick: () => void }) {
  const Icon = dir < 0 ? ChevronLeft : ChevronRight;
  return (
    <motion.button
      type="button"
      onClick={onClick}
      aria-label={dir < 0 ? "Previous project" : "Next project"}
      className="btn btn-ghost size-11 !p-0 hover:!bg-ink hover:!text-white"
      whileHover={{ scale: 1.08, x: dir * 2 }}
      whileTap={{ scale: 0.9 }}
    >
      <Icon className="size-5" />
    </motion.button>
  );
}

/** 3D tilt toward the pointer, with a glare highlight that follows it. */
function TiltCard({ children }: { children: ReactNode }) {
  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);
  const rx = useSpring(useTransform(my, [0, 1], [10, -10]), { stiffness: 200, damping: 18 });
  const ry = useSpring(useTransform(mx, [0, 1], [-12, 12]), { stiffness: 200, damping: 18 });
  const gx = useTransform(mx, (v) => `${v * 100}%`);
  const gy = useTransform(my, (v) => `${v * 100}%`);
  const glare = useMotionTemplate`radial-gradient(circle at ${gx} ${gy}, rgba(255,255,255,0.35), transparent 55%)`;
  const [hover, setHover] = useState(false);

  return (
    <motion.div
      className="relative size-full [transform-style:preserve-3d]"
      style={{ rotateX: rx, rotateY: ry }}
      whileHover={{ y: -14, scale: 1.04 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      onPointerEnter={() => setHover(true)}
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        mx.set((e.clientX - r.left) / r.width);
        my.set((e.clientY - r.top) / r.height);
      }}
      onPointerLeave={() => {
        setHover(false);
        mx.set(0.5);
        my.set(0.5);
      }}
    >
      {children}
      <motion.div
        aria-hidden
        className="pointer-events-none absolute inset-0 rounded-[inherit] mix-blend-overlay"
        style={{ background: glare, borderRadius: "1.4em", fontSize: "inherit" }}
        animate={{ opacity: hover ? 1 : 0 }}
      />
    </motion.div>
  );
}

/** A diagonal light band that sweeps across the active card. */
function Shine() {
  return (
    <motion.span
      aria-hidden
      className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/2 skew-x-[-20deg] bg-gradient-to-r from-transparent via-white/40 to-transparent"
      animate={{ x: ["0%", "420%"] }}
      transition={{ duration: 1.4, ease: "easeInOut", repeat: Infinity, repeatDelay: 2.2 }}
    />
  );
}

function Caption({ item }: { item: FanItem }) {
  if (item.kind === "me") {
    return (
      <p className="text-sm text-slate md:text-base">
        Shopify themes in Liquid, catalogues through the Admin API, and React interfaces.
      </p>
    );
  }
  const p = item.project;
  const href = p.liveDemoUrl ?? p.githubUrl;
  return (
    <div className="text-sm md:text-base">
      <p className="truncate text-slate">
        {p.developmentStatus === "in-development" && (
          <span className="mr-1.5 font-semibold text-ink">In development ·</span>
        )}
        {p.technologies.slice(0, 3).join(" · ")}
      </p>
      {href && (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="group mt-0.5 inline-flex items-center gap-1 font-semibold text-ink link-underline"
        >
          {p.liveDemoUrl ? "Visit site" : "View code"}
          <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </a>
      )}
    </div>
  );
}

function ProjectCardFace({
  project,
  index,
  total,
  fontSize,
  active,
}: {
  project: Project;
  index: number;
  total: number;
  fontSize: number;
  active: boolean;
}) {
  const skin = skins[(index - 1 + skins.length) % skins.length];
  const src = projectImage(project.image);
  const host = hostOf(project.liveDemoUrl);

  return (
    <div
      className={`relative flex size-full flex-col overflow-hidden rounded-[1.4em] p-[0.65em] text-left ring-1 transition-shadow duration-500 ${skin.card} ${
        active
          ? "shadow-[0_40px_70px_-20px_rgba(0,0,0,0.55),0_0_0_1px_rgba(255,255,255,0.06)]"
          : "shadow-[0_22px_45px_-18px_rgba(0,0,0,0.45)]"
      }`}
      style={{ fontSize }}
    >
      {/* Faint oversized index in the background */}
      <span
        aria-hidden
        className="pointer-events-none absolute -right-[0.15em] -bottom-[0.35em] text-[5.2em] leading-none font-black tracking-tighter opacity-[0.07]"
      >
        {String(index).padStart(2, "0")}
      </span>

      <div className="relative flex items-center justify-between text-[0.6em] font-bold uppercase tracking-[0.18em]">
        <span className="opacity-80">
          {String(index).padStart(2, "0")}
          <span className="opacity-50">/{String(total).padStart(2, "0")}</span>
        </span>
        <span className={`rounded-full px-[0.7em] py-[0.25em] ${skin.chip}`}>
          {project.category === "shopify" ? "Shopify" : "Front-end"}
        </span>
      </div>

      {/* Mini browser window */}
      <div className={`relative mt-[0.55em] flex flex-1 flex-col overflow-hidden rounded-[0.9em] ring-1 ${skin.frame}`}>
        <div className="flex items-center gap-[0.3em] px-[0.55em] py-[0.4em]">
          <span className="size-[0.38em] rounded-full bg-current opacity-40" />
          <span className="size-[0.38em] rounded-full bg-current opacity-40" />
          <span className="size-[0.38em] rounded-full bg-current opacity-40" />
          <span className={`ml-[0.35em] truncate text-[0.5em] ${skin.sub}`}>{host ?? "github.com"}</span>
        </div>
        <div className="relative flex-1 overflow-hidden bg-paper">
          {src && (
            <motion.img
              src={src}
              alt=""
              loading="lazy"
              draggable={false}
              className="absolute inset-0 size-full object-cover"
              // The active card pans across its screenshot, like a live preview.
              animate={
                active
                  ? { objectPosition: ["0% 0%", "100% 0%"], scale: [1, 1.08] }
                  : { objectPosition: "0% 0%", scale: 1 }
              }
              transition={
                active
                  ? { duration: 3.4, ease: "easeInOut", repeat: Infinity, repeatType: "mirror" }
                  : { duration: 0.6 }
              }
            />
          )}
          {!src && (
            <div className="absolute inset-0 grid place-items-center bg-[linear-gradient(160deg,#262626_0%,#050505_100%)] p-[0.6em] text-center text-white">
              <span className="text-[1.3em] leading-tight font-black tracking-tight">{project.name}</span>
            </div>
          )}
          {active && <Shine />}
        </div>
      </div>

      <div className="relative mt-[0.55em] flex items-end justify-between gap-[0.4em]">
        <div className="min-w-0">
          <p className="truncate text-[1.05em] leading-tight font-extrabold">{project.name}</p>
          <p className={`truncate text-[0.58em] ${skin.sub}`}>
            {project.developmentStatus === "in-development"
              ? "In development"
              : project.technologies.slice(0, 2).join(" · ")}
          </p>
        </div>
        <motion.span
          aria-hidden
          className={`grid size-[1.7em] shrink-0 place-items-center rounded-full ${skin.chip}`}
          animate={{ rotate: active ? 0 : -45, scale: active ? 1 : 0.85 }}
        >
          <ArrowUpRight className="size-[0.95em]" />
        </motion.span>
      </div>
    </div>
  );
}

function MeCard({ fontSize, active }: { fontSize: number; active: boolean }) {
  return (
    <div
      className="relative flex size-full flex-col overflow-hidden rounded-[1.4em] bg-[linear-gradient(160deg,#262626_0%,#050505_100%)] p-[0.9em] text-left text-white shadow-[0_40px_70px_-20px_rgba(0,0,0,0.6)] ring-1 ring-white/10"
      style={{ fontSize }}
    >
      {/* Moving grid backdrop */}
      <motion.div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.12] [background-image:linear-gradient(rgba(255,255,255,.6)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.6)_1px,transparent_1px)] [background-size:1.6em_1.6em]"
        animate={{ backgroundPosition: ["0em 0em", "1.6em 1.6em"] }}
        transition={{ duration: 4, ease: "linear", repeat: Infinity }}
      />
      <div className="relative flex items-center justify-between text-[0.6em] font-bold uppercase tracking-[0.18em] text-white/70">
        <span>KM—26</span>
        <span className="inline-flex items-center gap-[0.4em] rounded-full bg-white/10 px-[0.7em] py-[0.25em]">
          <span className="relative flex size-[0.6em]">
            <span className="absolute inset-0 animate-ping rounded-full bg-white opacity-70" />
            <span className="relative size-full rounded-full bg-white" />
          </span>
          Available
        </span>
      </div>
      <div className="relative flex flex-1 items-center justify-center">
        <motion.div
          className="absolute size-[6.8em] rounded-full border border-dashed border-white/30"
          animate={{ rotate: 360 }}
          transition={{ duration: 18, ease: "linear", repeat: Infinity }}
        />
        <motion.div
          className="absolute size-[5.4em] rounded-full border border-white/40"
          animate={{ rotate: -360, scale: [1, 1.06, 1] }}
          transition={{ rotate: { duration: 12, ease: "linear", repeat: Infinity }, scale: { duration: 2.4, repeat: Infinity } }}
        >
          <span className="absolute -top-[0.2em] left-1/2 size-[0.4em] -translate-x-1/2 rounded-full bg-white shadow-[0_0_0.8em_#fff]" />
        </motion.div>
        <div className="absolute size-[4.6em] rounded-full bg-white/10 blur-lg" />
        <span className="relative text-[3.4em] leading-none font-black tracking-tighter">
          K<span className="text-white/50">M</span>
        </span>
        {active && <Shine />}
      </div>
      <p className="relative text-[1.05em] leading-tight font-extrabold">{profile.name}</p>
      <p className="relative text-[0.6em] text-white/60">{profile.role}</p>
    </div>
  );
}
