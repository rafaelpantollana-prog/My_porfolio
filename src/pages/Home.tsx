import {
  ArrowRight,
  FlaskConical,
  GraduationCap,
  Map,
  Stethoscope,
  TrendingUp,
  type LucideIcon,
} from "lucide-react";
import { JOURNEY, PROFILE } from "../data/content";
import { Reveal, SampleTag, SectionTitle, Shell } from "../components/ui";

type Featured = {
  title: string;
  description: string;
  target: string;
  icon: LucideIcon;
};

const FEATURED: Featured[] = [
  {
    title: "Clinical Experience",
    description:
      "Rotations, bedside learning, and the slow accumulation of clinical judgment — case by case, patient by patient.",
    target: "clinical",
    icon: Stethoscope,
  },
  {
    title: "Research & Publications",
    description:
      "Reading evidence critically and learning to contribute to it, from first questions to finished manuscripts.",
    target: "research",
    icon: FlaskConical,
  },
  {
    title: "Academic Achievements",
    description:
      "Education, distinctions, and certifications, documented plainly and in order on the curriculum vitae.",
    target: "cv",
    icon: GraduationCap,
  },
  {
    title: "Professional Development",
    description:
      "Skills pursued deliberately between rotations — communication, documentation, and reflective practice.",
    target: "development",
    icon: TrendingUp,
  },
];

export default function HomePage({ navigate }: { navigate: (id: string) => void }) {
  return (
    <>
      {/* ── Hero: full-bleed portrait, soft gradient, content right ──── */}
      <section className="relative isolate overflow-hidden bg-transparent lg:flex lg:min-h-svh lg:items-end lg:bg-[#142B45]" aria-label="Introduction">
        <div className="relative z-0 bg-[#0e1a29] lg:hidden">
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
            background: "linear-gradient(to right, rgba(9,20,34,.78) 0%, rgba(9,20,34,.52) 58%, rgba(9,20,34,0) 86%)",
            backdropFilter: "blur(12px) saturate(135%)",
            WebkitBackdropFilter: "blur(12px) saturate(135%)",
            maskImage: "linear-gradient(to right, black 0%, black 68%, transparent 100%)",
            WebkitMaskImage: "linear-gradient(to right, black 0%, black 68%, transparent 100%)",
          }}
          aria-hidden
        />
        <div className="hero-copy relative z-20 -mt-10 flex w-full justify-start px-5 pb-24 pt-0 lg:mx-auto lg:mt-0 lg:max-w-7xl lg:px-8 lg:pb-24 lg:pt-28">
          <Reveal className="min-w-0 w-full basis-full lg:w-auto lg:basis-auto">
            <div className="hero-copy-panel min-w-0 w-full max-w-[calc(100vw-2.5rem)] rounded-[30px] px-4 pb-5 pt-5 sm:max-w-[560px] sm:px-5 sm:pb-6 sm:pt-6 lg:max-w-[620px] lg:rounded-none lg:px-0 lg:pb-0 lg:pt-0">
              <p className="text-xs font-bold leading-relaxed tracking-[0.02em] sm:text-sm" style={{ color: "#C9D6C2", textShadow: "0 1px 10px rgba(9,20,34,.45)" }}>
                {PROFILE.location} · Medical Student Portfolio
              </p>
              <h1 className="serif display mt-3 max-w-full whitespace-normal break-words text-[2.15rem] font-semibold leading-[1.05] tracking-[-0.025em] sm:mt-4 sm:text-[2.75rem] lg:mt-7 lg:text-7xl" style={{ color: "#FFFFFF" }}>
                {PROFILE.name}
              </h1>
              <p className="mt-5 w-full max-w-full whitespace-normal break-words text-[0.95rem] font-semibold leading-[1.45] tracking-[-0.01em] sm:max-w-xl sm:text-lg lg:max-w-xl lg:text-2xl xl:whitespace-nowrap" style={{ color: "rgba(248,247,243,.94)" }}>
                {PROFILE.title}
              </p>
              <p className="mt-4 w-full max-w-full break-words text-[0.9rem] leading-[1.6] tracking-[-0.005em] sm:max-w-xl sm:text-base lg:mt-7 lg:max-w-xl lg:text-lg" style={{ color: "rgba(248,247,243,.82)" }}>
                {PROFILE.intro}
              </p>
              <div className="mt-7 flex flex-col items-stretch gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:mt-8 lg:mt-9">
                <button type="button" className="btn hero-btn btn-primary w-full justify-center sm:w-auto lg:px-6 lg:text-base" style={{ background: "#F8F7F3", color: "#142B45", borderColor: "#F8F7F3" }} onClick={() => navigate("about")}>
                  Explore My Portfolio
                  <ArrowRight size={17} aria-hidden />
                </button>
                <button
                  type="button"
                  className="btn hero-btn w-full justify-center sm:w-auto lg:px-6 lg:text-base"
                  style={{ color: "#FFFFFF", border: "1px solid rgba(255,255,255,.45)", background: "rgba(255,255,255,.10)", backdropFilter: "blur(12px)", WebkitBackdropFilter: "blur(12px)" }}
                  onClick={() => navigate("cv")}
                >
                  View Curriculum Vitae
                </button>
              </div>
              <div className="mt-7 flex flex-wrap items-center gap-x-4 gap-y-1 border-t pt-5 text-sm font-semibold sm:mt-8 sm:gap-x-5 lg:mt-12 lg:text-base" style={{ color: "rgba(248,247,243,.72)", borderColor: "rgba(255,255,255,.25)" }}>
                <span>{PROFILE.school}</span>
                <span aria-hidden>·</span>
                <span>{PROFILE.location}</span>
              </div>
            </div>
          </Reveal>
        </div>

      </section>

      <Shell>

      {/* ── Professional snapshot ────────────────────────────────────── */}
      <section id="professional-snapshot" className="pt-20 sm:pt-24" aria-labelledby="snapshot-heading">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <SectionTitle
            title="Professional Snapshot"
            sub="The essentials, in one place — current role, field, focus, and goal."
          />
          <SampleTag>Editable profile</SampleTag>
        </div>
        <Reveal>
          <dl className="panel divide-hair overflow-hidden px-6 sm:px-8" style={{ borderRadius: 20 }}>
            {PROFILE.stats.map((stat) => (
              <div
                key={stat.label}
                className="grid gap-1 py-5 sm:grid-cols-[220px_1fr] sm:items-baseline sm:gap-6"
              >
                <dt className="text-sm font-semibold" style={{ color: "var(--muted)" }}>
                  {stat.label}
                </dt>
                <dd className="serif text-xl font-semibold" style={{ color: "var(--ink)" }}>
                  {stat.value}
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </section>

      {/* ── Featured sections ────────────────────────────────────────── */}
      <section className="pt-20 sm:pt-24" aria-labelledby="featured-heading">
        <SectionTitle
          title="Featured Sections"
          sub="Four doors into the portfolio — clinical work, inquiry, academics, and growth."
        />
        <div className="grid gap-5 sm:grid-cols-2">
          {FEATURED.map((item, i) => {
            const Icon = item.icon;
            return (
              <Reveal key={item.target} delay={i * 0.06}>
                <button
                  type="button"
                  onClick={() => navigate(item.target)}
                  className="panel card-hover group block h-full w-full px-6 py-7 text-left sm:px-8"
                  aria-label={`Go to ${item.title}`}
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
                    Enter section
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

      {/* ── The journey so far ───────────────────────────────────────── */}
      <section className="pt-20 sm:pt-24" aria-labelledby="journey-heading">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <SectionTitle
            title="The Journey So Far"
            sub="A preview of the path — foundations first, then the bedside, the library, and the community."
          />
          <SampleTag>Sample timeline</SampleTag>
        </div>
        <Reveal>
          <ol className="relative ml-2 space-y-10 border-l pl-8 sm:pl-10" style={{ borderColor: "var(--line)" }}>
            {JOURNEY.map((step) => (
              <li key={step.title} className="relative">
                <span
                  className="absolute -left-8 top-1.5 h-3 w-3 -translate-x-[6.5px] rounded-full sm:-left-10"
                  style={{ background: "var(--sage)", boxShadow: "0 0 0 4px var(--bg)" }}
                  aria-hidden
                />
                <p className="text-xs font-bold uppercase tracking-widest" style={{ color: "var(--accent-soft)" }}>
                  {step.when}
                </p>
                <h3 className="serif mt-1 text-xl font-semibold sm:text-2xl" style={{ color: "var(--ink)" }}>
                  {step.title}
                </h3>
                <p className="mt-1.5 max-w-2xl leading-relaxed" style={{ color: "var(--muted)" }}>
                  {step.d}
                </p>
              </li>
            ))}
          </ol>
        </Reveal>
      </section>

      {/* ── Manifesto ────────────────────────────────────────────────── */}
      <section className="pt-24 sm:pt-32" aria-label="Guiding values">
        <Reveal>
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-sm font-bold tracking-wide" style={{ color: "var(--accent-soft)" }}>
              Guiding Principle
            </p>
            <blockquote className="serif display mt-6 text-3xl font-semibold leading-snug sm:text-4xl lg:text-[2.75rem]" style={{ color: "var(--ink)" }}>
              &ldquo;Driven by curiosity, grounded in compassion, and committed to
              lifelong learning.&rdquo;
            </blockquote>
            <p className="mx-auto mt-7 max-w-2xl text-lg leading-relaxed" style={{ color: "var(--muted)" }}>
              Those three commitments shape every page that follows: how cases are
              approached, how evidence is weighed, and how feedback is received. Medicine
              is learned over a career — this portfolio is where that learning is kept
              honest, in public, one entry at a time.
            </p>
          </div>
        </Reveal>
      </section>

      {/* ── Closing CTA band ─────────────────────────────────────────── */}
      <section className="pt-20 sm:pt-24" aria-labelledby="roadmap-cta-heading">
        <Reveal>
          <div
            className="rounded-3xl px-6 py-12 text-center sm:px-12 sm:py-16"
            style={{ background: "#142B45" }}
          >
            <p className="text-sm font-bold tracking-wide" style={{ color: "#A6B5A0" }}>
              Where this is headed
            </p>
            <h2 id="roadmap-cta-heading" className="serif display mx-auto mt-4 max-w-2xl text-3xl font-semibold text-white sm:text-4xl">
              Start with the roadmap
            </h2>
            <p className="mx-auto mt-4 max-w-xl leading-relaxed" style={{ color: "rgba(248,247,243,.78)" }}>
              From medical school to licensure, residency, and a career of service —
              the whole route, laid out phase by phase.
            </p>
            <button
              type="button"
              className="btn btn-primary mt-8"
              style={{ background: "#F8F7F3", color: "#142B45", borderColor: "#F8F7F3" }}
              onClick={() => navigate("roadmap")}
            >
              <Map size={17} aria-hidden />
              Start with the roadmap
              <ArrowRight size={16} aria-hidden />
            </button>
          </div>
        </Reveal>
      </section>
      </Shell>
    </>
  );
}
