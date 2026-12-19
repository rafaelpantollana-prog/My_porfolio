import { useCallback, useEffect, useRef, useState, type ComponentType } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowUp, FileText, FlaskConical, House, LayoutGrid, Linkedin, Mail, Map,
  Moon, PenLine, Stethoscope, Sun, TrendingUp, User, Users, type LucideIcon,
} from "lucide-react";
import { NAV, PROFILE, type PageId } from "./data/content";
import HomePage from "./pages/Home";
import AboutPage from "./pages/About";
import CvPage from "./pages/Cv";
import ClinicalPage from "./pages/Clinical";
import ResearchPage from "./pages/Research";
import ActivitiesPage from "./pages/Activities";
import DevelopmentPage from "./pages/Development";
import StatementPage from "./pages/Statement";
import RoadmapPage from "./pages/Roadmap";
import ContactPage from "./pages/Contact";

/* One-page site: every former "page" is now a section on a single scroll.
   `navigate(id)` smooth-scrolls to that section instead of swapping pages. */
const SECTIONS: { id: PageId; label: string; Component: ComponentType<{ navigate: (id: string) => void }> }[] = [
  { id: "home", label: "Home", Component: HomePage },
  { id: "about", label: "About Me", Component: AboutPage },
  { id: "cv", label: "Curriculum Vitae", Component: CvPage },
  { id: "clinical", label: "Clinical Journey", Component: ClinicalPage },
  { id: "research", label: "Research & Publications", Component: ResearchPage },
  { id: "activities", label: "Activities & Leadership", Component: ActivitiesPage },
  { id: "development", label: "Professional Development", Component: DevelopmentPage },
  { id: "statement", label: "Personal Statement", Component: StatementPage },
  { id: "roadmap", label: "Roadmap", Component: RoadmapPage },
  { id: "contact", label: "Contact", Component: ContactPage },
];

const SHORT: Record<PageId, string> = {
  home: "Home", about: "About", cv: "CV", clinical: "Clinical", research: "Research",
  activities: "Activities", development: "Development", statement: "Statement", roadmap: "Roadmap", contact: "Contact",
};

const ICONS: Record<PageId, LucideIcon> = {
  home: House, about: User, cv: FileText, clinical: Stethoscope, research: FlaskConical,
  activities: Users, development: TrendingUp, statement: PenLine, roadmap: Map, contact: Mail,
};

/* Mobile bottom bar: 4 main tabs + "More" (everything else, incl. Contact). */
const PRIMARY_MOBILE: PageId[] = ["home", "about", "clinical", "research"];
const MORE_MOBILE: PageId[] = ["cv", "activities", "development", "statement", "roadmap", "contact"];
const LABELS: Record<PageId, string> = Object.fromEntries(NAV.map((n) => [n.id, n.label])) as Record<PageId, string>;

const BACKDROP_IMAGES = [
  { src: "/bg1.jpg", className: "site-backdrop site-backdrop-one" },
  { src: "/bg2.jpg", className: "site-backdrop site-backdrop-two" },
  { src: "/bg3.jpg", className: "site-backdrop site-backdrop-three" },
  { src: "/bg4.jpg", className: "site-backdrop site-backdrop-four" },
];

function hashRaw(): string {
  return window.location.hash.replace(/^#\/?/, "");
}

function idFromHash(): PageId | null {
  const raw = hashRaw();
  return NAV.some((n) => n.id === raw) ? (raw as PageId) : null;
}

export default function App() {
  const [active, setActive] = useState<PageId>("home");
  const [moreOpen, setMoreOpen] = useState(false);
  const [dark, setDark] = useState(() => { try { return localStorage.getItem("rafael-theme") === "dark"; } catch { return false; } });
  const [showTop, setShowTop] = useState(false);
  const reduce = useReducedMotion();
  const scrollLockRef = useRef<PageId | null>(null);
  const scrollUnlockTimerRef = useRef<number | null>(null);

  const finishScrollLock = useCallback(() => {
    const pending = scrollLockRef.current;
    scrollLockRef.current = null;
    if (scrollUnlockTimerRef.current !== null) {
      window.clearTimeout(scrollUnlockTimerRef.current);
      scrollUnlockTimerRef.current = null;
    }
    if (pending) setActive(pending);
  }, []);

  /* Scroll to a section (used by the dock, footer, and in-page buttons). */
  const navigate = useCallback((id: string) => {
    const next = NAV.some((n) => n.id === id) ? (id as PageId) : "home";
    setMoreOpen(false);
    setActive(next);
    if (reduce) {
      scrollLockRef.current = null;
    } else {
      scrollLockRef.current = next;
      if (scrollUnlockTimerRef.current !== null) window.clearTimeout(scrollUnlockTimerRef.current);
      scrollUnlockTimerRef.current = window.setTimeout(finishScrollLock, 850);
    }
    document.getElementById(next)?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
    try { window.history.pushState(null, "", `#${next}`); } catch { /* sandboxed frame */ }
  }, [finishScrollLock, reduce]);

  /* Always start at Home on a fresh load, even if the previous section left a hash in the URL. */
  useEffect(() => {
    if (window.location.hash) {
      window.history.replaceState(null, "", `${window.location.pathname}${window.location.search}`);
    }
  }, []);

  /* Scroll-spy: highlight the dock item for the section currently in view. */
  useEffect(() => {
    const sections = NAV
      .map((n) => document.getElementById(n.id))
      .filter((el): el is HTMLElement => el !== null);
    const obs = new IntersectionObserver(
      (entries) => {
        const pending = scrollLockRef.current;
        if (pending) {
          if (entries.some((entry) => entry.isIntersecting && entry.target.id === pending)) {
            finishScrollLock();
          }
          return;
        }
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id as PageId);
        });
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: 0 },
    );
    sections.forEach((s) => obs.observe(s));

    const onScroll = () => setShowTop(window.scrollY > 700);
    const onScrollEnd = () => {
      const pending = scrollLockRef.current;
      if (!pending) return;
      const target = document.getElementById(pending);
      if (target && Math.abs(target.getBoundingClientRect().top) > 12) return;
      finishScrollLock();
    };
    const onHash = () => {
      const id = idFromHash();
      if (id) setActive(id);
      else if (hashRaw().startsWith("cv-")) setActive("cv");
    };
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setMoreOpen(false); };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("scrollend", onScrollEnd);
    window.addEventListener("hashchange", onHash);
    window.addEventListener("keydown", onKey);
    return () => {
      obs.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("scrollend", onScrollEnd);
      window.removeEventListener("hashchange", onHash);
      window.removeEventListener("keydown", onKey);
      if (scrollUnlockTimerRef.current !== null) window.clearTimeout(scrollUnlockTimerRef.current);
    };
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = dark ? "dark" : "light";
    try { localStorage.setItem("rafael-theme", dark ? "dark" : "light"); } catch { /* noop */ }
  }, [dark]);

  const moreActive = MORE_MOBILE.includes(active);

  const activeIndicator = (layoutId: string) => (
    <motion.span
      layoutId={layoutId}
      className="dock-link-indicator"
      transition={reduce ? { duration: 0.01 } : { type: "spring", bounce: 0, duration: 0.22 }}
      aria-hidden
    />
  );

  const dockButton = (id: PageId) => {
    const Icon = ICONS[id];
    const isActive = active === id;
    return (
      <button
        type="button"
        className={`dock-link ${isActive ? "active" : ""}`}
        aria-current={isActive ? "true" : undefined}
        aria-label={LABELS[id]}
        title={LABELS[id]}
        onClick={() => navigate(id)}
      >
        {isActive && activeIndicator("desktop-dock-active")}
        <Icon size={19} strokeWidth={isActive ? 2.1 : 1.9} aria-hidden />
        <span
          aria-hidden
          className={`overflow-hidden whitespace-nowrap transition-all duration-200 ease-out ${
            isActive ? "ml-1.5 max-w-[130px] opacity-100" : "ml-0 max-w-0 opacity-0"
          } xl:ml-1.5 xl:max-w-[130px] xl:opacity-100`}
        >
          {SHORT[id]}
        </span>
      </button>
    );
  };

  return (
    <div className="relative min-h-screen">
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden>
        {BACKDROP_IMAGES.map((image) => (
          <div
            key={image.src}
            className={image.className}
            style={{ backgroundImage: `url("${image.src}")` }}
          />
        ))}
      </div>

      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[70] focus:rounded-lg focus:px-3 focus:py-2" style={{ background: "#142B45", color: "#F8F7F3" }}>Skip to content</a>

      {/* Theme toggle — floating frosted chip (the top bar is gone) */}
      <button
        type="button"
        className="glass print:hidden fixed left-4 top-4 z-[60] flex h-11 w-11 items-center justify-center rounded-full border transition-transform active:scale-95"
        style={{ borderColor: "var(--line2)", color: "var(--ink)" }}
        onClick={() => setDark((d) => !d)}
        aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
      >
        {dark ? <Sun size={18} aria-hidden /> : <Moon size={18} aria-hidden />}
      </button>

      {/* ── One scroll: all sections stacked ── */}
      <main id="main" className="relative z-10">
        {SECTIONS.map((section, i) => (
          <section
            key={section.id}
            id={section.id}
            aria-label={section.label}
            className={i === 0 ? undefined : "border-t"}
            style={i === 0 ? undefined : { borderColor: "var(--line2)" }}
          >
            <section.Component navigate={navigate} />
          </section>
        ))}
      </main>

      {/* ── Footer (extra bottom padding clears the floating dock) ── */}
      <footer className="relative z-10 pb-24 sm:pb-28" style={{ background: "#142B45", color: "#c7d3e0" }}>
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:px-8 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <p className="serif text-xl font-semibold text-white">John Rafael E. Pantollana</p>
            <p className="mt-1 text-sm font-semibold" style={{ color: "#8fa8bf" }}>{PROFILE.tagline}</p>
            <p className="mt-4 max-w-sm text-sm leading-relaxed">Driven by curiosity, grounded in compassion, committed to lifelong learning.</p>
            <div className="mt-5 flex gap-2">
              <a className="rounded-full border p-2.5 transition-colors hover:bg-white/10" style={{ borderColor: "rgba(255,255,255,.2)" }} href={PROFILE.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn (placeholder)"><Linkedin size={17} /></a>
              <a className="rounded-full border p-2.5 transition-colors hover:bg-white/10" style={{ borderColor: "rgba(255,255,255,.2)" }} href={`mailto:${PROFILE.email}`} aria-label="Email"><Mail size={17} /></a>
            </div>
          </div>
          <nav aria-label="Footer">
            <p className="text-sm font-bold text-white">Portfolio</p>
            <ul className="mt-3 space-y-2 text-sm">
              {NAV.slice(0, 5).map((n) => <li key={n.id}><button className="transition-colors hover:text-white" onClick={() => navigate(n.id)}>{n.label}</button></li>)}
            </ul>
          </nav>
          <nav aria-label="Footer more">
            <p className="text-sm font-bold text-white">More</p>
            <ul className="mt-3 space-y-2 text-sm">
              {NAV.slice(5).map((n) => <li key={n.id}><button className="transition-colors hover:text-white" onClick={() => navigate(n.id)}>{n.label}</button></li>)}
            </ul>
          </nav>
        </div>
        <div className="border-t" style={{ borderColor: "rgba(255,255,255,.12)" }}>
          <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2 px-5 py-4 text-xs sm:px-8" style={{ color: "#8fa8bf" }}>
            <span>© {new Date().getFullYear()} John Rafael E. Pantollana. Sample content is labelled and replaceable.</span>
            <span>{PROFILE.location}</span>
          </div>
        </div>
      </footer>

      {/* ── Mobile "More" sheet (frosted panel above the dock) ── */}
      <AnimatePresence>
        {moreOpen && (
          <>
            <button
              type="button"
              aria-label="Close menu"
              className="print:hidden fixed inset-0 z-[54] cursor-default md:hidden"
              onClick={() => setMoreOpen(false)}
            />
            <motion.div
              id="more-menu"
              initial={{ opacity: 0, y: 12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8, scale: 0.99 }}
              transition={reduce ? { duration: 0.1 } : { type: "spring", bounce: 0, duration: 0.35 }}
              className="print:hidden fixed inset-x-3 bottom-24 z-[55] origin-bottom md:hidden"
              style={{ transformOrigin: "bottom center" }}
            >
              <nav className="glass rounded-[24px] border p-2" style={{ borderColor: "var(--line2)" }} aria-label="More sections">
                <div className="grid grid-cols-2 gap-1">
                  {MORE_MOBILE.map((id) => (
                    <button
                      key={id}
                      type="button"
                      className={`dock-link ${active === id ? "active" : ""}`}
                      aria-current={active === id ? "true" : undefined}
                      onClick={() => navigate(id)}
                    >
                      {active === id && activeIndicator("mobile-more-active")}
                      {(() => { const Icon = ICONS[id]; return <Icon size={18} aria-hidden />; })()}
                      <span className="ml-1.5">{SHORT[id]}</span>
                    </button>
                  ))}
                </div>
              </nav>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* ── Bottom dock · mobile: 5 tabs + More ── */}
      <nav
        aria-label="Primary"
        className="glass print:hidden fixed inset-x-2 z-[60] flex items-center gap-1 rounded-[28px] border p-2 md:hidden"
        style={{ bottom: "max(0.75rem, env(safe-area-inset-bottom))", borderColor: "var(--line2)" }}
      >
        {PRIMARY_MOBILE.map((id) => {
          const Icon = ICONS[id];
          const isActive = active === id;
          return (
            <button
              key={id}
              type="button"
              className={`dock-link min-h-[56px] min-w-0 flex-1 flex-col gap-1 px-1.5 text-[11px] leading-tight ${isActive ? "active" : ""}`}
              aria-current={isActive ? "true" : undefined}
              aria-label={LABELS[id]}
              onClick={() => navigate(id)}
            >
              {isActive && activeIndicator("mobile-dock-active")}
              <Icon size={21} strokeWidth={isActive ? 2.1 : 1.9} aria-hidden />
              <span>{SHORT[id]}</span>
            </button>
          );
        })}
        <button
          type="button"
          className={`dock-link min-h-[56px] min-w-0 flex-1 flex-col gap-1 px-1.5 text-[11px] leading-tight ${moreActive || moreOpen ? "active" : ""}`}
          aria-expanded={moreOpen}
          aria-controls="more-menu"
          aria-label="More sections"
          onClick={() => setMoreOpen((o) => !o)}
        >
          {(moreActive || moreOpen) && activeIndicator("mobile-dock-active")}
          <LayoutGrid size={21} strokeWidth={moreActive || moreOpen ? 2.1 : 1.9} aria-hidden />
          <span>More</span>
        </button>
      </nav>

      {/* ── Bottom dock · tablet/desktop: floating frosted glass pill ── */}
      <nav
        aria-label="Primary"
        className="glass no-scrollbar print:hidden fixed left-1/2 z-[60] hidden max-w-[calc(100vw-2rem)] -translate-x-1/2 overflow-x-auto rounded-full border p-1.5 md:block"
        style={{ bottom: "max(1.25rem, env(safe-area-inset-bottom))", borderColor: "var(--line2)" }}
      >
        <ul className="flex items-center gap-0.5">
          {NAV.map((n) => (
            <li key={n.id} className="shrink-0">{dockButton(n.id)}</li>
          ))}
        </ul>
      </nav>

      {/* Back to top — sits above the dock so the two never collide */}
      <AnimatePresence>
        {showTop && (
          <motion.button
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={reduce ? { duration: 0.1 } : { type: "spring", bounce: 0, duration: 0.3 }}
            className="glass print:hidden fixed bottom-24 right-4 z-[58] flex h-11 w-11 items-center justify-center rounded-full border shadow-lg transition-transform active:scale-95 md:bottom-28"
            style={{ borderColor: "var(--line2)", color: "var(--ink)" }}
            onClick={() => window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" })}
            aria-label="Back to top"
          >
            <ArrowUp size={18} aria-hidden />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}
