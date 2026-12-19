import { Coffee, Lightbulb, Users } from "lucide-react";
import { ACTIVITIES, PROFILE } from "../data/content";
import { PageHero, Reveal, SampleTag, SectionTitle, Shell } from "../components/ui";

/* Personal-voice placeholders for "Beyond the White Coat".
   Edit these in src/data/content.ts (see ABOUT.beyond) when replacing with real text. */
const BEYOND = [
  {
    icon: Lightbulb,
    title: "Curiosity",
    text: "I keep a running list of questions I can't yet answer — about a syndrome, a study, or why a guideline changed. Some get resolved in the library; the best ones stay open long enough to change how I think. [Edit with a real example of yours.]",
  },
  {
    icon: Users,
    title: "Teamwork",
    text: "Most worthwhile work in medicine is team work — in study groups, on wards, and in community programs. I try to be the person who prepares, listens, and follows through. [Edit with a real team or project.]",
  },
  {
    icon: Coffee,
    title: "Balance",
    text: "Reading, writing reflections, music, sport, and time with family keep me steady through demanding terms. Rest is part of staying safe and present for patients, not a reward after them. [Edit with your real interests.]",
  },
];

export default function ActivitiesPage({ navigate }: { navigate: (id: string) => void }) {
  return (
    <>
      <PageHero
        eyebrow="Activities & Leadership"
        title="Activities & Leadership"
        lead="Roles, service, and organizations beyond the examination hall — where teamwork, responsibility, and communication are practiced, not just studied."
      />
      <Shell>
        <SectionTitle title="Roles & involvement" sub="Editorial entries from your activities log. Every row below is sample content until replaced with real roles and dates." />
        <div className="grid gap-5 sm:grid-cols-2">
          {ACTIVITIES.map((a, i) => (
            <Reveal key={`${a.role}-${i}`} delay={i * 0.05}>
              <article className="panel card-hover flex h-full flex-col p-6 sm:p-7">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="serif text-xl font-semibold leading-snug" style={{ color: "var(--ink)" }}>{a.role}</h3>
                  <span className="tag shrink-0">{a.kind}</span>
                </div>
                <p className="mt-2 font-semibold" style={{ color: "var(--accent)", background: "none" }}>{a.org}</p>
                <p className="tnum mt-1 text-sm" style={{ color: "var(--muted)" }}>{a.dates}</p>
                <p className="mt-4 flex-1 leading-relaxed" style={{ color: "var(--muted)" }}>{a.d}</p>
                <div className="mt-5"><SampleTag /></div>
              </article>
            </Reveal>
          ))}
        </div>

        <div className="mt-20">
          <SectionTitle
            title="Beyond the White Coat"
            sub="The person behind the roles — a quieter record of curiosity, teamwork, and balance."
          />
          <div className="grid gap-6 lg:grid-cols-5">
            <div className="space-y-5 lg:col-span-3">
              {BEYOND.map((b, i) => (
                <Reveal key={b.title} delay={i * 0.05}>
                  <article className="panel card-hover p-6 sm:p-7">
                    <div className="flex items-center gap-3">
                      <span
                        className="inline-flex h-10 w-10 items-center justify-center rounded-full"
                        style={{ border: "1px solid var(--line)", color: "var(--accent)", background: "var(--surface)" }}
                        aria-hidden="true"
                      >
                        <b.icon size={18} strokeWidth={1.8} />
                      </span>
                      <h3 className="serif text-xl font-semibold" style={{ color: "var(--ink)" }}>{b.title}</h3>
                    </div>
                    <p className="mt-3 leading-relaxed" style={{ color: "var(--muted)" }}>{b.text}</p>
                  </article>
                </Reveal>
              ))}
              <p className="text-sm" style={{ color: "var(--muted)" }}>
                Personal-voice placeholders — edit in <code className="tnum">src/data/content.ts</code>.
              </p>
            </div>

            <Reveal delay={0.1} className="lg:col-span-2">
              <div
                className="img-zoom relative aspect-[4/5] h-full min-h-72 overflow-hidden rounded-[20px] lg:sticky lg:top-6"
                role="img"
                aria-label={`${PROFILE.name} — profile photo`}
              >
                <img
                  src={PROFILE.photo}
                  alt={`Portrait of ${PROFILE.name}`}
                  className="h-full w-full object-cover object-right-top"
                  loading="lazy"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#142B45]/65 via-transparent to-transparent" aria-hidden="true" />
                <div className="absolute inset-x-5 bottom-5 rounded-2xl border px-4 py-3 backdrop-blur-md" style={{ borderColor: "rgba(255,255,255,.28)", background: "rgba(20,43,69,.32)" }}>
                  <p className="serif text-lg font-semibold text-white">{PROFILE.name}</p>
                  <p className="mt-1 text-sm" style={{ color: "rgba(255,255,255,.82)" }}>{PROFILE.title}</p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>

        <Reveal className="mt-20">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <p className="serif text-xl italic" style={{ color: "var(--ink)" }}>Leadership is service, practiced repeatedly.</p>
            <div className="flex flex-wrap gap-3">
              <button type="button" className="btn btn-ghost" onClick={() => navigate("development")}>Professional development</button>
              <button type="button" className="btn btn-primary" onClick={() => navigate("contact")}>Get in touch</button>
            </div>
          </div>
        </Reveal>
      </Shell>
    </>
  );
}
