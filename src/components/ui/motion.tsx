import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  animate,
  motion,
  useInView,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import { ease, fadeUp } from "./tokens";

/** Fades and lifts its content into place the first time it scrolls into view. */
export function Reveal({
  children,
  className,
  delay = 0,
  as = "div",
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  as?: "div" | "li" | "p" | "section";
}) {
  const Tag = motion[as];
  return (
    <Tag
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.2 }}
      variants={fadeUp}
      transition={{ delay }}
    >
      {children}
    </Tag>
  );
}

/** Parent that staggers its <StaggerItem> children as it enters the viewport. */
export function Stagger({
  children,
  className,
  as = "div",
  gap = 0.08,
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  as?: "div" | "ul" | "ol" | "dl";
  gap?: number;
  delay?: number;
}) {
  const Tag = motion[as];
  return (
    <Tag
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.15 }}
      variants={{ hidden: {}, show: { transition: { staggerChildren: gap, delayChildren: delay } } }}
    >
      {children}
    </Tag>
  );
}

export function StaggerItem({
  children,
  className,
  as = "div",
}: {
  children: ReactNode;
  className?: string;
  as?: "div" | "li";
}) {
  const Tag = motion[as];
  return (
    <Tag className={className} variants={fadeUp}>
      {children}
    </Tag>
  );
}

/** 3D tilt toward the pointer, with a glare highlight that follows it (from the hero fan). */
export function TiltCard({
  children,
  className = "",
  intensity = 1,
  lift = true,
}: {
  children: ReactNode;
  className?: string;
  intensity?: number;
  lift?: boolean;
}) {
  const reduce = useReducedMotion();
  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);
  const rx = useSpring(useTransform(my, [0, 1], [10 * intensity, -10 * intensity]), { stiffness: 200, damping: 18 });
  const ry = useSpring(useTransform(mx, [0, 1], [-12 * intensity, 12 * intensity]), { stiffness: 200, damping: 18 });
  const gx = useTransform(mx, (v) => `${v * 100}%`);
  const gy = useTransform(my, (v) => `${v * 100}%`);
  const glare = useMotionTemplate`radial-gradient(circle at ${gx} ${gy}, var(--skin-glow, rgba(255,255,255,0.35)), transparent 55%)`;
  const [hover, setHover] = useState(false);

  return (
    <motion.div
      className={`relative [transform-style:preserve-3d] ${className}`}
      style={reduce ? undefined : { rotateX: rx, rotateY: ry, transformPerspective: 1200 }}
      whileHover={reduce || !lift ? undefined : { y: -8 }}
      transition={{ type: "spring", stiffness: 300, damping: 22 }}
      onPointerEnter={(e) => e.pointerType === "mouse" && setHover(true)}
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse") return;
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
        className="pointer-events-none absolute inset-0 z-20 rounded-[var(--radius-card)] mix-blend-overlay"
        style={{ background: glare }}
        animate={{ opacity: hover ? 1 : 0 }}
      />
    </motion.div>
  );
}

/** A diagonal light band that sweeps across its parent (parent needs overflow-hidden + relative). */
export function Shine({ repeat = true }: { repeat?: boolean }) {
  const reduce = useReducedMotion();
  if (reduce) return null;
  return (
    <motion.span
      aria-hidden
      className="pointer-events-none absolute inset-y-0 -left-1/2 z-10 w-1/2 skew-x-[-20deg] bg-gradient-to-r from-transparent via-white/40 to-transparent"
      initial={{ x: "0%" }}
      animate={{ x: ["0%", "420%"] }}
      transition={{ duration: 1.4, ease: "easeInOut", repeat: repeat ? Infinity : 0, repeatDelay: 2.2 }}
    />
  );
}

/** Rotating dashed dial with running text, the same ornament that sits behind the hero fan. */
export function Dial({ text, className = "", duration = 50 }: { text: string; className?: string; duration?: number }) {
  const reduce = useReducedMotion();
  const id = useRef(`dial-${Math.random().toString(36).slice(2, 8)}`).current;
  return (
    <motion.svg
      aria-hidden
      viewBox="0 0 500 500"
      className={`pointer-events-none ${className}`}
      animate={reduce ? undefined : { rotate: 360 }}
      transition={{ duration, ease: "linear", repeat: Infinity }}
    >
      <defs>
        <path id={id} d="M250,250 m-205,0 a205,205 0 1,1 410,0 a205,205 0 1,1 -410,0" />
      </defs>
      <circle cx="250" cy="250" r="240" fill="none" stroke="currentColor" strokeDasharray="2 8" />
      <circle cx="250" cy="250" r="170" fill="none" stroke="currentColor" strokeOpacity=".35" />
      <text fill="currentColor" fontSize="15" letterSpacing="6" fontWeight="600">
        <textPath href={`#${id}`}>{text}</textPath>
      </text>
    </motion.svg>
  );
}

/** Counts from 0 to `value` once it scrolls into view. */
export function CountUp({ value, className }: { value: number; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const reduce = useReducedMotion();
  const [shown, setShown] = useState(reduce ? value : 0);

  useEffect(() => {
    if (!inView || reduce) return;
    const controls = animate(0, value, { duration: 1.4, ease, onUpdate: (v) => setShown(Math.round(v)) });
    return () => controls.stop();
  }, [inView, value, reduce]);

  return (
    <span ref={ref} className={className}>
      {shown}
    </span>
  );
}

/** Pulsing status dot; takes the current text color. */
export function LiveDot({ className = "size-2.5" }: { className?: string }) {
  return (
    <span aria-hidden className={`relative inline-flex ${className}`}>
      <span className="absolute inset-0 animate-ping rounded-full bg-current opacity-60 motion-reduce:animate-none" />
      <span className="relative size-full rounded-full bg-current" />
    </span>
  );
}
