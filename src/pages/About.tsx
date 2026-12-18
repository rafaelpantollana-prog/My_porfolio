import { ArrowRight, Compass } from "lucide-react";
import { ABOUT, PROFILE } from "../data/content";
import { PageHero, Portrait, Reveal, SampleTag, SectionTitle, Shell } from "../components/ui";

export default function AboutPage({ navigate }: { navigate: (id: string) => void }) {
  return (
    <>
      <PageHero
        eyebrow="About Me"
        title={PROFILE.shortName}
        lead={PROFILE.tagline}
      />

      <Shell>
        {/* ── Portrait + biography ───────────────────────────────────── */}
        <section aria-labelledby="biography-heading">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
            <Reveal className="lg:col-span-4">
              <div className="mx-auto max-w-sm lg:mx-0">
                <Portrait />
                <p className="mt-4 text-center text-sm lg:text-left" style={{ color: "var(--muted)" }}>
                  {PROFILE.name} · {PROFILE.title}
                </p>
              </div>
            </Reveal>
            <Reveal delay={0.08} className="lg:col-span-8">
              <h2 id="biography-heading" className="serif text-2xl font-semibold sm:text-3xl" style={{ color: "var(--ink)" }}>
                Biography
              </h2>
              <div className="mt-5 space-y-5 text-lg leading-relaxed" style={{ color: "var(--ink2)" }}>
                {ABOUT.bio.map((paragraph) => (
                  <p key={paragraph.slice(0, 32)}>{paragraph}</p>
                ))}
              </div>
              <div className="mt-8 flex flex-wrap gap-3">
                <button type="button" className="btn btn-primary" onClick={() => navigate("cv")}>
                  View Curriculum Vitae
                  <ArrowRight size={16} aria-hidden />
                </button>
                <button type="button" className="btn btn-ghost" onClick={() => navigate("contact")}>
                  Get in Touch
                </button>
              </div>
            </Reveal>
          </div>
        </section>

        {/* ── Academic background ────────────────────────────────────── */}
        <section className="pt-20 sm:pt-24" aria-labelledby="education-heading">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <SectionTitle
              title="Academic Background"
              sub="Education in order — schools and years to be completed with real details."
            />
            <SampleTag>Sample rows — replace</SampleTag>
          </div>
          <Reveal>
            <div className="panel divide-hair overflow-hidden px-6 sm:px-8">
              {ABOUT.education.map((row) => (
                <article key={row.degree} className="py-6 first:pt-7 last:pb-7">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <h3 className="serif text-xl font-semibold" style={{ color: "var(--ink)" }}>
                      {row.degree}
                    </h3>
                    <SampleTag>Sample</SampleTag>
                  </div>
                  <p className="mt-1 font-semibold" style={{ color: "var(--accent)" }}>
                    {row.place}
                  </p>
                  <p className="mt-1.5 max-w-2xl leading-relaxed" style={{ color: "var(--muted)" }}>
                    {row.detail}
                  </p>
                </article>
              ))}
            </div>
          </Reveal>
        </section>

        {/* ── Medical interests ──────────────────────────────────────── */}
        <section className="pt-20 sm:pt-24" aria-labelledby="interests-heading">
          <SectionTitle
            title="Medical Interests"
            sub="The questions I keep returning to — in the wards, in reading, and in research."
          />
          <Reveal>
            <ul className="flex flex-wrap gap-2.5" aria-label="Medical interests">
              {ABOUT.interests.map((interest) => (
                <li key={interest} className="tag">
                  {interest}
                </li>
              ))}
            </ul>
          </Reveal>
        </section>

        {/* ── Personal values ────────────────────────────────────────── */}
        <section className="pt-20 sm:pt-24" aria-labelledby="values-heading">
          <SectionTitle
            title="Personal Values"
            sub="Held to a simple standard: how I would want to be treated as a patient — and how I want my patients treated."
          />
          <div className="grid gap-5 sm:grid-cols-2">
            {ABOUT.values.map((value, i) => (
              <Reveal key={value.t} delay={i * 0.06}>
                <article className="panel h-full px-6 py-6 sm:px-7">
                  <p className="tnum text-xs font-bold tracking-widest" style={{ color: "var(--accent-soft)" }}>
                    {String(i + 1).padStart(2, "0")}
                  </p>
                  <h3 className="serif mt-2 text-xl font-semibold" style={{ color: "var(--ink)" }}>
                    {value.t}
                  </h3>
                  <p className="mt-2 leading-relaxed" style={{ color: "var(--muted)" }}>
                    {value.d}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </section>

        {/* ── Career aspirations ─────────────────────────────────────── */}
        <section className="pt-20 sm:pt-24" aria-labelledby="aspirations-heading">
          <Reveal>
            <div className="rounded-3xl px-6 py-10 sm:px-10 sm:py-12" style={{ background: "#142B45" }}>
              <p className="inline-flex items-center gap-2 text-sm font-bold tracking-wide" style={{ color: "#A6B5A0" }}>
                <Compass size={16} aria-hidden />
                Career Aspirations
              </p>
              <h2 id="aspirations-heading" className="sr-only">
                Career aspirations
              </h2>
              <blockquote className="serif display mt-4 max-w-3xl text-2xl font-semibold leading-snug text-white sm:text-3xl">
                &ldquo;{ABOUT.aspirations}&rdquo;
              </blockquote>
              <button
                type="button"
                className="btn btn-primary mt-8"
                style={{ background: "#F8F7F3", color: "#142B45", borderColor: "#F8F7F3" }}
                onClick={() => navigate("roadmap")}
              >
                See the Roadmap
                <ArrowRight size={16} aria-hidden />
              </button>
            </div>
          </Reveal>
        </section>

        {/* ── Beyond medicine ────────────────────────────────────────── */}
        <section className="pt-20 sm:pt-24" aria-labelledby="beyond-heading">
          <SectionTitle title="Beyond Medicine" />
          <Reveal>
            <article className="panel px-6 py-7 sm:px-8">
              <p className="max-w-3xl text-lg leading-relaxed" style={{ color: "var(--ink2)" }}>
                {ABOUT.beyond}
              </p>
              <p className="mt-4">
                <SampleTag>Sample — replace with real interests</SampleTag>
              </p>
            </article>
          </Reveal>
        </section>

        {/* ── Editable-content note ──────────────────────────────────── */}
        <Reveal className="pt-14">
          <p
            className="border-t pt-6 text-sm leading-relaxed"
            style={{ borderColor: "var(--line)", color: "var(--muted)" }}
          >
            <span className="font-semibold" style={{ color: "var(--ink)" }}>Editable content:</span>{" "}
            the text on this page lives in{" "}
            <code className="tnum text-[0.9em] font-semibold">src/data/content.ts</code>{" "}
            (<span className="tnum">PROFILE</span> and <span className="tnum">ABOUT</span>) — edit it
            there and this page updates automatically. Sample rows are labelled until replaced with
            real schools, years, and interests.
          </p>
        </Reveal>
      </Shell>
    </>
  );
}
