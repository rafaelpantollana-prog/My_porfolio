import { motion, useReducedMotion } from "framer-motion";
import { BookOpenText, ChevronDown, GraduationCap, Info, NotebookPen } from "lucide-react";
import { REFLECTIONS, ROTATIONS, SKILLS_TRACKER } from "../data/content";
import { PageHero, Reveal, SampleTag, SectionTitle, Shell } from "../components/ui";

export default function ClinicalPage({ navigate }: { navigate: (id: string) => void }) {
  const reduce = useReducedMotion();

  return (
    <>
      <PageHero
        eyebrow="Clinical Journey"
        title="Clinical Journey"
        lead="Hospital rotations — departments, objectives, skills practiced, and what each posting taught me. Built slowly, case by case, under supervision."
      >
        <div className="panel mt-6 flex max-w-2xl items-start gap-3 p-4">
          <Info size={18} className="mt-0.5 shrink-0" style={{ color: "var(--accent-soft)" }} aria-hidden />
          <p className="text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
            <span className="font-semibold" style={{ color: "var(--ink)" }}>A note on these entries:</span> all
            rotations below are sample entries. They contain no patient-identifiable information — replace them
            with your own de-identified learning notes.
          </p>
        </div>
        <div className="mt-4">
          <SampleTag>Sample entries — no patient-identifiable info</SampleTag>
        </div>
      </PageHero>

      <Shell>
        {/* Rotations */}
        <SectionTitle
          title="Rotations"
          sub="Each card is a posting: what I set out to learn, the skills I practiced, and a short reflection kept private until it can be written without identifying anyone."
        />
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {ROTATIONS.map((rotation, index) => (
            <Reveal key={rotation.dept} delay={Math.min(index * 0.05, 0.25)} className="h-full">
              <article className="panel card-hover flex h-full flex-col p-6">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="serif text-xl font-semibold leading-snug" style={{ color: "var(--ink)" }}>
                    {rotation.dept}
                  </h3>
                  <SampleTag>Sample</SampleTag>
                </div>
                <p className="mt-1.5 text-sm" style={{ color: "var(--muted)" }}>
                  {rotation.inst} · {rotation.dates}
                </p>

                <p className="mt-4 text-[15px] leading-relaxed" style={{ color: "var(--ink2)" }}>
                  {rotation.objectives}
                </p>

                <ul className="mt-4 flex flex-wrap gap-1.5" aria-label={`Skills practiced in ${rotation.dept}`}>
                  {rotation.skills.map((skill) => (
                    <li key={skill} className="tag">{skill}</li>
                  ))}
                </ul>

                <details className="faq mt-5 border-t pt-4" style={{ borderColor: "var(--line2)" }}>
                  <summary className="flex items-center justify-between gap-2 text-sm font-semibold" style={{ color: "var(--ink)" }}>
                    <span className="inline-flex items-center gap-2">
                      <BookOpenText size={16} aria-hidden /> Reflection
                    </span>
                    <ChevronDown size={17} className="chev shrink-0" style={{ color: "var(--muted)" }} aria-hidden />
                  </summary>
                  <blockquote
                    className="mt-3 border-l-2 pl-3 text-sm italic leading-relaxed"
                    style={{ borderColor: "var(--accent-soft)", color: "var(--muted)" }}
                  >
                    {rotation.insight}
                  </blockquote>
                </details>
              </article>
            </Reveal>
          ))}
        </div>

        {/* Skills tracker */}
        <div className="mt-16">
          <SectionTitle
            title="Clinical Skills Tracker"
            sub="Illustrative sample — update as you grow. Percentages are self-assessed against supervised practice, not examinations or credentialing."
          />
          <Reveal>
            <div className="panel p-6">
              <div className="mb-2 flex flex-wrap items-center justify-between gap-3">
                <p className="inline-flex items-center gap-2 text-sm font-semibold" style={{ color: "var(--ink)" }}>
                  <GraduationCap size={17} aria-hidden /> Self-assessed progress
                </p>
                <SampleTag>Illustrative sample — update as you grow</SampleTag>
              </div>
              <div className="divide-hair">
                {SKILLS_TRACKER.map((item, index) => (
                  <div key={item.skill} className="grid grid-cols-[1fr_auto] items-center gap-x-4 gap-y-2 py-3.5 sm:grid-cols-[200px_1fr_48px]">
                    <span className="order-1 text-sm font-medium" style={{ color: "var(--ink)" }}>{item.skill}</span>
                    <div
                      className="order-3 col-span-2 h-1.5 overflow-hidden rounded-full sm:order-2 sm:col-span-1"
                      style={{ background: "var(--line2)" }}
                      role="progressbar"
                      aria-valuenow={item.pct}
                      aria-valuemin={0}
                      aria-valuemax={100}
                      aria-label={`${item.skill}: ${item.pct}%`}
                    >
                      <motion.div
                        className="h-full rounded-full"
                        style={{ background: "var(--accent)" }}
                        initial={{ width: reduce ? `${item.pct}%` : "0%" }}
                        whileInView={{ width: `${item.pct}%` }}
                        viewport={{ once: true, margin: "-40px" }}
                        transition={{ duration: reduce ? 0 : 0.9, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
                      />
                    </div>
                    <span className="tnum order-2 justify-self-end text-right text-sm font-semibold sm:order-3" style={{ color: "var(--muted)" }}>
                      {item.pct}%
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>

        {/* Reflection journal */}
        <div className="mt-16">
          <SectionTitle
            title="Clinical Reflection Journal"
            sub="Short, de-identified notes on what the wards actually taught — including the mistakes. Open an entry to read it."
          />
          <Reveal>
            <div className="panel divide-hair overflow-hidden">
              <div className="flex flex-wrap items-center justify-between gap-3 px-6 pt-5 pb-1">
                <p className="inline-flex items-center gap-2 text-sm font-semibold" style={{ color: "var(--ink)" }}>
                  <NotebookPen size={16} aria-hidden /> Journal entries
                </p>
                <SampleTag>Sample entries</SampleTag>
              </div>
              {REFLECTIONS.map((entry) => (
                <details key={entry.title} className="faq group px-6">
                  <summary className="flex items-center justify-between gap-4 py-4">
                    <span>
                      <span className="serif block text-lg font-semibold" style={{ color: "var(--ink)" }}>{entry.title}</span>
                      <span className="mt-0.5 block text-sm" style={{ color: "var(--muted)" }}>{entry.date}</span>
                    </span>
                    <ChevronDown size={18} className="chev shrink-0" style={{ color: "var(--muted)" }} aria-hidden />
                  </summary>
                  <p className="max-w-2xl pb-5 text-[15px] leading-relaxed" style={{ color: "var(--muted)" }}>
                    {entry.text}
                  </p>
                </details>
              ))}
            </div>
          </Reveal>
        </div>

        <Reveal className="mt-12">
          <div className="flex flex-wrap gap-3">
            <button type="button" className="btn btn-ghost" onClick={() => navigate("cv")}>
              See the CV version
            </button>
            <button type="button" className="btn btn-ghost" onClick={() => navigate("roadmap")}>
              Where this leads next
            </button>
          </div>
        </Reveal>
      </Shell>
    </>
  );
}
