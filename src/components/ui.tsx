import { motion, useReducedMotion } from "framer-motion";
import { PROFILE } from "../data/content";
import type { ReactNode } from "react";

/* Scroll reveal — short fade+rise, reduced-motion aware (Apple §14 / unslop §9) */
export function Reveal({ children, delay = 0, className }: { children: ReactNode; delay?: number; className?: string }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? { opacity: 0 } : { opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: reduce ? 0.15 : 0.45, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

export function SampleTag({ children = "Sample — replace" }: { children?: string }) {
  return <span className="sample-tag">{children}</span>;
}

/* Editorial section header used across the one-page site */
export function PageHero({ eyebrow, title, lead, children }: { eyebrow: string; title: string; lead?: string; children?: ReactNode }) {
  return (
    <header className="mx-auto max-w-6xl px-5 pb-8 pt-12 sm:px-8 sm:pb-10 sm:pt-20">
      <Reveal>
        <p className="text-sm font-bold tracking-wide" style={{ color: "var(--accent-soft)" }}>{eyebrow}</p>
        <h2 className="serif display mt-3 text-4xl sm:text-5xl lg:text-6xl font-semibold" style={{ color: "var(--ink)" }}>{title}</h2>
        {lead && <p className="mt-4 max-w-2xl text-base leading-relaxed sm:mt-5 sm:text-lg" style={{ color: "var(--muted)" }}>{lead}</p>}
        {children}
      </Reveal>
    </header>
  );
}

export function SectionTitle({ title, sub }: { title: string; sub?: string }) {
  return (
    <Reveal className="mb-6">
      <h2 className="serif text-2xl sm:text-3xl font-semibold" style={{ color: "var(--ink)" }}>{title}</h2>
      {sub && <p className="mt-2 max-w-2xl leading-relaxed" style={{ color: "var(--muted)" }}>{sub}</p>}
    </Reveal>
  );
}

/* Portrait — real photo (public/my_profile.jpg). Swap the file to change it. */
export function Portrait({ className = "", ratio = "aspect-[4/5]" }: { className?: string; ratio?: string }) {
  return (
    <div className={`img-zoom relative ${ratio} rounded-3xl ${className}`} style={{ boxShadow: "var(--shadow)" }}>
      <img src={PROFILE.photo} alt={`Portrait of ${PROFILE.name}`} className="h-full w-full object-cover object-right-top rounded-3xl" loading="eager" />
      <div className="pointer-events-none absolute inset-0 rounded-3xl" style={{ boxShadow: "inset 0 0 0 1px var(--line2)" }} />
    </div>
  );
}

export function Shell({ children }: { children: ReactNode }) {
  return <main className="mx-auto max-w-6xl px-5 sm:px-8 pb-24">{children}</main>;
}
