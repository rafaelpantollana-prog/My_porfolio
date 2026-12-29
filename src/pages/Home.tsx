import { useEffect, useRef, useState, type ComponentType } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { createPortal } from "react-dom";
import {
  ArrowRight,
  FlaskConical,
  GraduationCap,
  Stethoscope,
  TrendingUp,
  X,
  type LucideIcon,
} from "lucide-react";
import { ACADEMIC_ACHIEVEMENTS, CLINICAL_EXPERIENCE, PROFESSIONAL_DEVELOPMENT, PROFILE, RESEARCH_PUBLICATION } from "../data/content";
import { Reveal, SectionTitle, Shell } from "../components/ui";
import AboutPage from "./About";
import CvPage from "./Cv";

type Featured = {
  title: string;
  description: string;
  target: string;
  icon: LucideIcon;
  Component: ComponentType<{ navigate: (id: string) => void }>;
};

function ResearchPublicationPopup() {
  // Split the title into two balanced lines; each line is a block span and
  // the font size below scales with the container (cqw) so the two lines
  // never wrap further, at any width.
  const words = RESEARCH_PUBLICATION.title.split(" ");
  let firstLine = "";
  for (const word of words) {
    if (firstLine.length >= RESEARCH_PUBLICATION.title.length / 2) break;
    firstLine = firstLine ? `${firstLine} ${word}` : word;
  }
  const secondLine = RESEARCH_PUBLICATION.title.slice(firstLine.length).trim();

  const logoClass = "flex shrink-0 items-center justify-center";

  return (
    <div className="research-popup-body mx-auto max-w-6xl px-5 pb-16 pt-14 sm:px-10 sm:pb-20 sm:pt-20 lg:px-12">
      <Reveal>
        <div className="[container-type:inline-size]">
        <div aria-hidden="true" className="mb-8 border-t sm:mb-10" style={{ borderColor: "var(--accent-soft)" }} />
        <div className="grid grid-cols-2 items-center gap-x-[3cqw] gap-y-5 [grid-template-areas:'msu_psych'_'title_title'] sm:grid-cols-[auto_minmax(0,1fr)_auto] sm:[grid-template-areas:'msu_title_psych']">
          <span className={`${logoClass} justify-self-start [grid-area:msu]`}>
            <img
              src="/msu%20iit%20logo.png"
              alt="Mindanao State University – Iligan Institute of Technology logo"
              className="aspect-square w-[13cqw] object-contain"
              loading="lazy"
            />
          </span>
          <h2
            className="research-popup-title serif display min-w-0 text-center font-semibold leading-[1.18] text-[3.4cqw] sm:text-[2.3cqw] [grid-area:title]"
            style={{ color: "var(--ink)" }}
          >
            <span className="block">{firstLine}</span>
            <span className="block">{secondLine}</span>
          </h2>
          <span className={`${logoClass} justify-self-end [grid-area:psych]`}>
            <img
              src="/psyc%20logo.png"
              alt="Psychology Society, College of Arts and Social Sciences, MSU-IIT logo"
              className="aspect-square w-[13cqw] object-contain"
              loading="lazy"
            />
          </span>
        </div>
        </div>
        <div className="research-popup-details mt-12 grid max-w-5xl gap-8 border-t pt-7 sm:grid-cols-[minmax(13rem,.8fr)_minmax(0,1.4fr)] sm:gap-12">
          <div>
            <p className="research-popup-label">Recognition</p>
            <p className="mt-3 text-lg font-semibold sm:text-xl" style={{ color: "var(--ink)" }}>
              {RESEARCH_PUBLICATION.award}
            </p>
          </div>
          <div>
            <p className="research-popup-label">Presented at</p>
            <div className="mt-3 space-y-3 text-base leading-relaxed sm:text-lg" style={{ color: "var(--muted)" }}>
            {RESEARCH_PUBLICATION.presentedAt.map((venue) => (
              <p key={venue}>{venue}</p>
            ))}
            </div>
          </div>
        </div>
      </Reveal>
    </div>
  );
}

function AcademicSectionTitle({ children }: { children: string }) {
  return (
    <h2 className="text-[0.78rem] font-bold uppercase" style={{ color: "var(--accent-soft)", letterSpacing: "0.12em" }}>
      {children}
    </h2>
  );
}

function AcademicAchievementsPopup() {
  return (
    <div className="mx-auto max-w-3xl px-5 pb-16 pt-10 sm:px-10 sm:pb-20 sm:pt-14">
      <Reveal>
        {/* ── Education timeline: one formal vertical bar, hairline rules ── */}
        <div className="mt-2">
          <AcademicSectionTitle>Education</AcademicSectionTitle>
          <ol className="relative mt-6 ml-[7px] border-l-2 pl-8 sm:pl-10" style={{ borderColor: "rgba(255,255,255,.38)" }}>
            {ACADEMIC_ACHIEVEMENTS.education.map((entry) => (
              <li key={entry.school} className="relative pb-10 last:pb-2 sm:pb-12">
                <span
                  aria-hidden="true"
                  className="absolute -left-8 top-1.5 h-[15px] w-[15px] -translate-x-[7.5px] rounded-full sm:-left-10"
                  style={{ background: "var(--bg)", border: "2px solid var(--accent-soft)" }}
                />
                <h3 className="serif max-w-xl text-xl font-semibold leading-snug sm:text-2xl" style={{ color: "var(--ink)" }}>
                  {entry.school}
                </h3>
                <div className="mt-2 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                  <p className="text-base font-semibold sm:text-lg" style={{ color: "var(--ink2)" }}>
                    {entry.program}
                  </p>
                  <p className="tnum shrink-0 text-sm font-semibold" style={{ color: "var(--muted)" }}>
                    {entry.period}
                  </p>
                </div>
                <p className="mt-5 text-[0.72rem] font-bold uppercase" style={{ color: "var(--accent-soft)", letterSpacing: "0.1em" }}>
                  Recognition
                </p>
                <div
                  className="mt-3 overflow-hidden rounded-[18px] border"
                  style={{ borderColor: "var(--line)", background: "rgba(255,255,255,.05)" }}
                >
                  {entry.recognitions.map((item, i) => (
                    <p
                      key={item}
                      className="px-4 py-4 text-[0.95rem] font-semibold leading-relaxed sm:px-5 sm:text-base"
                      style={{
                        color: "var(--ink)",
                        letterSpacing: "-0.01em",
                        ...(i > 0 ? { borderTop: "1px solid var(--line2)" } : undefined),
                      }}
                    >
                      {item}
                    </p>
                  ))}
                </div>

                {/* Competitions & leadership earned at this school (MSU-IIT) */}
                {entry.competitions.length > 0 && (
                  <>
                    <p className="mt-7 text-[0.72rem] font-bold uppercase" style={{ color: "var(--accent-soft)", letterSpacing: "0.1em" }}>
                      Competitions
                    </p>
                    <div
                      className="mt-3 overflow-hidden rounded-[18px] border"
                      style={{ borderColor: "var(--line)", background: "rgba(255,255,255,.05)" }}
                    >
                      {entry.competitions.map((item, i) => (
                        <div
                          key={item.title}
                          className="px-4 py-4 sm:px-5"
                          style={i > 0 ? { borderTop: "1px solid var(--line2)" } : undefined}
                        >
                          <h4 className="text-[0.95rem] font-semibold sm:text-base" style={{ color: "var(--ink)", letterSpacing: "-0.01em" }}>
                            {item.title}
                            <span className="tnum ml-2 text-sm font-semibold" style={{ color: "var(--muted)" }}>{item.period}</span>
                          </h4>
                          <p className="mt-1 text-sm leading-relaxed sm:text-[0.95rem]" style={{ color: "var(--muted)" }}>
                            {item.results.join("  ·  ")}
                          </p>
                        </div>
                      ))}
                    </div>
                  </>
                )}

                {entry.leadership.length > 0 && (
                  <>
                    <p className="mt-6 text-[0.72rem] font-bold uppercase" style={{ color: "var(--accent-soft)", letterSpacing: "0.1em" }}>
                      Leadership
                    </p>
                    <div
                      className="mt-3 overflow-hidden rounded-[18px] border"
                      style={{ borderColor: "var(--line)", background: "rgba(255,255,255,.05)" }}
                    >
                      {entry.leadership.map((item, i) => (
                        <div
                          key={item.organization}
                          className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 px-4 py-4 sm:px-5"
                          style={i > 0 ? { borderTop: "1px solid var(--line2)" } : undefined}
                        >
                          <div className="min-w-0">
                            <h4 className="text-[0.95rem] font-semibold sm:text-base" style={{ color: "var(--ink)", letterSpacing: "-0.01em" }}>
                              {item.organization}
                            </h4>
                            <p className="mt-1 text-sm leading-relaxed sm:text-[0.95rem]" style={{ color: "var(--muted)" }}>
                              {item.role}
                            </p>
                          </div>
                          <p className="tnum shrink-0 text-sm font-semibold" style={{ color: "var(--muted)" }}>
                            {item.period}
                          </p>
                        </div>
                      ))}
                    </div>
                  </>
                )}
              </li>
            ))}
          </ol>
        </div>

      </Reveal>
    </div>
  );
}

type ExperienceEntry = (typeof PROFESSIONAL_DEVELOPMENT.internships)[number];

function ExperienceRow({ item, first }: { item: ExperienceEntry; first: boolean }) {
  return (
    <div
      className="px-5 py-6 sm:px-7 sm:py-7"
      style={first ? undefined : { borderTop: "1px solid var(--line2)" }}
    >
      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
        <h3 className="text-lg font-semibold sm:text-xl" style={{ color: "var(--ink)", letterSpacing: "-0.01em" }}>
          {item.role}
        </h3>
        <p className="tnum shrink-0 text-sm font-semibold" style={{ color: "var(--muted)" }}>
          {item.period} · {item.duration}
        </p>
      </div>
      <p className="mt-1.5 text-[0.95rem] leading-relaxed sm:text-base" style={{ color: "var(--ink2)" }}>
        {item.organization} · {item.type}
      </p>
      <p className="mt-1 text-sm leading-relaxed sm:text-[0.95rem]" style={{ color: "var(--muted)" }}>
        {item.location} · {item.mode}
      </p>
      <p className="mt-4 text-sm leading-relaxed sm:text-[0.95rem]" style={{ color: "var(--ink2)" }}>
        <span className="font-bold" style={{ color: "var(--accent-soft)" }}>Skills&nbsp;&nbsp;</span>
        <span className="font-semibold">{item.skills.join(" · ")}</span>
      </p>
    </div>
  );
}

function ExperiencePanel({ entries }: { entries: ExperienceEntry[] }) {
  return (
    <div
      className="mt-5 overflow-hidden rounded-[22px] border"
      style={{ borderColor: "var(--line)", background: "rgba(255,255,255,.05)" }}
    >
      {entries.map((item, i) => (
        <ExperienceRow key={item.role} item={item} first={i === 0} />
      ))}
    </div>
  );
}

function ProfessionalDevelopmentPopup() {
  return (
    <div className="mx-auto max-w-3xl px-5 pb-16 pt-10 sm:px-10 sm:pb-20 sm:pt-14">
      <Reveal>
        <div className="mt-2">
          <AcademicSectionTitle>Internships</AcademicSectionTitle>
          <ExperiencePanel entries={PROFESSIONAL_DEVELOPMENT.internships} />
        </div>
        <div className="mt-12">
          <AcademicSectionTitle>Personal Experience</AcademicSectionTitle>
          <ExperiencePanel entries={PROFESSIONAL_DEVELOPMENT.personalExperiences} />
        </div>
      </Reveal>
    </div>
  );
}

function ClinicalExperiencePopup() {
  return (
    <div className="mx-auto max-w-3xl px-5 pb-16 pt-10 sm:px-10 sm:pb-20 sm:pt-14">
      <Reveal>
        <div className="mt-2">
          <AcademicSectionTitle>Medical Missions</AcademicSectionTitle>
          <div
            className="mt-5 overflow-hidden rounded-[22px] border"
            style={{ borderColor: "var(--line)", background: "rgba(255,255,255,.05)" }}
          >
            {CLINICAL_EXPERIENCE.missions.map((item, i) => (
              <div
                key={item.title}
                className="px-5 py-6 sm:px-7 sm:py-7"
                style={i > 0 ? { borderTop: "1px solid var(--line2)" } : undefined}
              >
                <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                  <h3 className="text-lg font-semibold sm:text-xl" style={{ color: "var(--ink)", letterSpacing: "-0.01em" }}>
                    {item.title}
                  </h3>
                  <p className="tnum shrink-0 text-sm font-semibold" style={{ color: "var(--muted)" }}>
                    {item.date}
                  </p>
                </div>
                <p className="mt-1.5 text-[0.95rem] leading-relaxed sm:text-base" style={{ color: "var(--muted)" }}>
                  {item.location}
                </p>
                {(item.lead || item.description) && (
                  <div className="mt-6 border-t pt-5" style={{ borderColor: "var(--line)" }}>
                    {item.lead && (
                      <p className="text-base font-semibold leading-relaxed sm:text-lg" style={{ color: "var(--ink2)" }}>
                        {item.lead}
                      </p>
                    )}
                    {item.description && (
                      <p
                        className="ml-5 mt-2.5 border-l-2 pl-4 text-justify text-[0.85rem] italic leading-relaxed sm:ml-8 sm:pl-5 sm:text-[0.9rem]"
                        style={{ color: "var(--muted)", borderColor: "var(--accent-soft)" }}
                      >
                        {item.description}
                      </p>
                    )}
                  </div>
                )}
                {item.images.length > 0 && (
                  <div className="mt-5 grid grid-cols-2 gap-2 sm:gap-3">
                    {item.images.map((src, i) => (
                      <img
                        key={src}
                        src={src}
                        alt={`${item.title} photo ${i + 1}`}
                        loading="lazy"
                        className={
                          i === 0 && item.images.length !== 2
                            ? "col-span-2 aspect-[16/10] w-full rounded-[14px] object-cover"
                            : "aspect-[3/2] w-full rounded-[14px] object-cover"
                        }
                      />
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </Reveal>
    </div>
  );
}

const FEATURED: Featured[] = [
  {
    title: "Clinical Experience",
    description:
      "Rotations, bedside learning, and the slow accumulation of clinical judgment — case by case, patient by patient.",
    target: "clinical",
    icon: Stethoscope,
    Component: ClinicalExperiencePopup,
  },
  {
    title: "Research & Publications",
    description:
      "Reading evidence critically and learning to contribute to it, from first questions to finished manuscripts.",
    target: "research",
    icon: FlaskConical,
    Component: ResearchPublicationPopup,
  },
  {
    title: "Academic Achievements",
    description:
      "Education, distinctions, competition awards, and leadership — documented plainly and in order.",
    target: "cv",
    icon: GraduationCap,
    Component: AcademicAchievementsPopup,
  },
  {
    title: "Professional Development",
    description: "Internships, Conferences, Personal Experiences",
    target: "development",
    icon: TrendingUp,
    Component: ProfessionalDevelopmentPopup,
  },
];

export default function HomePage({ navigate }: { navigate: (id: string) => void }) {
  const [open, setOpen] = useState<Featured | null>(null);
  const reduce = useReducedMotion();
  const closeRef = useRef<HTMLButtonElement>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);

  const closePopup = () => {
    setOpen(null);
    triggerRef.current?.focus();
  };

  /* Links inside a popped-up section leave the popup, then scroll as usual. */
  const popupNavigate = (id: string) => {
    setOpen(null);
    navigate(id);
  };

  useEffect(() => {
    if (!open) return;
    closeRef.current?.focus();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(null); };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
      triggerRef.current?.focus();
    };
  }, [open]);

  const OpenIcon = open?.icon;

  return (
    <>
      {/* ── Hero: full-bleed portrait, soft gradient, content right ──── */}
      <section className="relative isolate overflow-hidden bg-transparent lg:flex lg:min-h-svh lg:items-end" style={{ background: "var(--hero-bg)" }} aria-label="Introduction">
        <div className="relative z-0 lg:hidden" style={{ background: "var(--hero-bg)" }}>
          <img
            src={PROFILE.photo}
            alt=""
            aria-hidden
            className="block h-auto w-full object-contain"
            loading="eager"
          />
        </div>
        {/* Full-bleed photo with a soft backdrop for the text overlay */}
        <img
          src={PROFILE.photo}
          alt=""
          aria-hidden
          className="hero-img absolute inset-y-0 left-0 z-0 hidden h-full w-[145%] max-w-none scale-110 object-cover lg:block"
          style={{ filter: "blur(64px) saturate(135%) brightness(.72)" }}
          loading="eager"
        />
        <img
          src={PROFILE.photo}
          alt=""
          aria-hidden
          className="hero-portrait absolute inset-0 z-0 hidden h-full w-full object-cover lg:block"
          loading="eager"
        />
        {/* Horizontal overlay darkens the copy area and ends at the midpoint. */}
        <div
          className="pointer-events-none absolute inset-y-0 left-0 z-10 hidden w-[70%] lg:block"
          style={{
            background: "var(--hero-overlay)",
            backdropFilter: "blur(12px) saturate(135%)",
            WebkitBackdropFilter: "blur(12px) saturate(135%)",
            maskImage: "linear-gradient(to right, black 0%, black 68%, transparent 100%)",
            WebkitMaskImage: "linear-gradient(to right, black 0%, black 68%, transparent 100%)",
          }}
          aria-hidden
        />
        <div className="hero-copy relative z-20 -mt-10 flex w-full justify-start px-5 pb-6 pt-0 sm:pb-10 lg:mx-auto lg:mt-0 lg:max-w-7xl lg:px-8 lg:pb-24 lg:pt-28">
          <Reveal className="min-w-0 w-full basis-full lg:w-auto lg:basis-auto">
            <div className="hero-copy-panel min-w-0 w-full max-w-[calc(100vw-2.5rem)] rounded-[30px] px-4 pb-5 pt-5 sm:max-w-[560px] sm:px-5 sm:pb-6 sm:pt-6 lg:max-w-[620px] lg:rounded-none lg:px-0 lg:pb-0 lg:pt-0">
              <p className="text-xs font-bold leading-relaxed tracking-[0.02em] sm:text-sm" style={{ color: "#C9D6C2", textShadow: "0 1px 10px rgba(9,20,34,.45)" }}>
                {PROFILE.location} · Medical Student Portfolio
              </p>
              <h1 className="serif display mt-3 max-w-full whitespace-normal break-words text-[2.15rem] font-semibold leading-[1.05] tracking-[-0.025em] sm:mt-4 sm:text-[2.75rem] lg:mt-7 lg:text-7xl" style={{ color: "#FFFFFF" }}>
                {PROFILE.name}
              </h1>
              <p className="mt-5 w-full max-w-full whitespace-normal break-words text-[0.95rem] font-semibold leading-[1.45] tracking-[-0.01em] sm:max-w-xl sm:text-lg lg:max-w-xl lg:text-2xl xl:whitespace-nowrap" style={{ color: "rgba(248,247,243,.94)" }}>
                {PROFILE.title.replace(/\s*\|\s*Research Enthusiast$/, "")}
              </p>
              <p className="mt-4 w-full max-w-full break-words text-[0.9rem] leading-[1.6] tracking-[-0.005em] sm:max-w-xl sm:text-base lg:mt-7 lg:max-w-xl lg:text-lg" style={{ color: "rgba(248,247,243,.82)" }}>
                {PROFILE.intro}
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-x-4 gap-y-1 border-t pt-5 text-sm font-semibold sm:mt-8 sm:gap-x-5 lg:mt-12 lg:text-base" style={{ color: "rgba(248,247,243,.72)", borderColor: "rgba(255,255,255,.25)" }}>
                <span>{PROFILE.school}</span>
                <span aria-hidden>·</span>
                <span>{PROFILE.location}</span>
              </div>
            </div>
          </Reveal>
        </div>

      </section>

      {/* ── About Me: immediately after the hero ─────────────────────── */}
      <div className="hero-transition" aria-hidden="true" />
      <section id="about" aria-label="About Me">
        <AboutPage navigate={navigate} />
      </section>

      <Shell>

      {/* ── Featured sections ────────────────────────────────────────── */}
      <section className="pt-20 sm:pt-24" aria-labelledby="featured-heading">
        <SectionTitle title="Featured Sections" />
        <div className="grid gap-5 sm:grid-cols-2">
          {FEATURED.map((item, i) => {
            const Icon = item.icon;
            return (
              <Reveal key={item.target} delay={i * 0.06}>
                <button
                  type="button"
                  onClick={(e) => { triggerRef.current = e.currentTarget; setOpen(item); }}
                  className="panel card-hover group block h-full w-full px-6 py-7 text-left sm:px-8"
                  aria-label={`Open ${item.title}`}
                  aria-haspopup="dialog"
                  aria-expanded={open?.target === item.target}
                >
                  <span
                    className="inline-flex h-11 w-11 items-center justify-center rounded-full"
                    style={{ background: "var(--surface)", border: "1px solid var(--line)", color: "var(--accent)" }}
                  >
                    <Icon size={20} aria-hidden />
                  </span>
                  <span className="serif mt-5 block text-2xl font-semibold" style={{ color: "var(--ink)" }}>
                    {item.title}
                  </span>
                  <span className="mt-2 block leading-relaxed" style={{ color: "var(--muted)" }}>
                    {item.description}
                  </span>
                  <span
                    className="mt-5 inline-flex items-center gap-2 text-sm font-bold"
                    style={{ color: "var(--accent)" }}
                  >
                    View
                    <ArrowRight
                      size={16}
                      aria-hidden
                      className="transition-transform duration-200 group-hover:translate-x-1"
                    />
                  </span>
                </button>
              </Reveal>
            );
          })}
        </div>
      </section>

      </Shell>

      {/* ── Featured pop-up: portaled to <body> so <main>'s stacking context
             (z-10) cannot trap it below the root-level dock (z-[60]). ──── */}
      {createPortal(
      <AnimatePresence>
        {open && (
          <motion.div
            className="print:hidden fixed inset-0 z-[80] flex"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduce ? 0.1 : 0.2 }}
          >
            <button
              type="button"
              aria-label="Close"
              className="popup-backdrop absolute inset-0 cursor-default"
              onClick={closePopup}
            />
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="featured-popup-title"
              className="popup-dark popup-surface relative m-auto flex h-[calc(100dvh-1.5rem)] w-[calc(100vw-1.5rem)] flex-col overflow-hidden rounded-[26px] sm:w-[min(80rem,calc(100vw-3rem))]"
              initial={reduce ? { opacity: 0 } : { opacity: 0, y: 24, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={reduce ? { opacity: 0 } : { opacity: 0, y: 12, scale: 0.99 }}
              transition={reduce ? { duration: 0.1 } : { type: "spring", bounce: 0, duration: 0.35 }}
            >
              <div
                className="popup-header sticky top-0 z-10 flex shrink-0 items-center justify-between gap-3 px-4 py-3.5 sm:px-6 sm:py-4"
              >
                <p className="flex min-w-0 items-center gap-2.5">
                  {OpenIcon && (
                    <span
                      className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full"
                      style={{ background: "var(--surface)", border: "1px solid var(--line)", color: "var(--accent)" }}
                    >
                      <OpenIcon size={15} aria-hidden />
                    </span>
                  )}
                  <span id="featured-popup-title" className="serif truncate text-lg font-semibold" style={{ color: "var(--ink)" }}>
                    {open.title}
                  </span>
                </p>
                <button
                  ref={closeRef}
                  type="button"
                  onClick={closePopup}
                  aria-label={`Close ${open.title}`}
                  className="glass flex h-11 w-11 shrink-0 items-center justify-center rounded-full border transition-transform active:scale-95"
                  style={{ borderColor: "var(--line2)", color: "var(--ink)" }}
                >
                  <X size={18} aria-hidden />
                </button>
              </div>
              <div className="popup-scroll min-h-0 flex-1 overflow-y-auto">
                <open.Component navigate={popupNavigate} />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      , document.body)}
    </>
  );
}
