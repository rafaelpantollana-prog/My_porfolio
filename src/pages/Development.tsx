import { Award, BookOpen, Presentation, Users } from "lucide-react";
import { CERTS, EVENTS, MEMBERSHIPS } from "../data/content";
import { PageHero, Reveal, SampleTag, SectionTitle, Shell } from "../components/ui";

/* Sample CME rows composed for this page — replace with real completed courses. */
const CME_LOG = [
  {
    course: "Sample continuing-education course — replace title",
    provider: "Provider / platform — replace",
    detail: "20XX · Sample credits — add hours and certificate ref. when completed",
  },
  {
    course: "Sample seminar or module — replace title",
    provider: "Organizer — replace",
    detail: "20XX · Sample credits — add hours and certificate ref. when completed",
  },
];

function GroupHeading({ icon: Icon, title }: { icon: typeof Award; title: string }) {
  return (
    <div className="mb-4 flex items-center gap-3">
      <span
        className="inline-flex h-10 w-10 items-center justify-center rounded-full"
        style={{ border: "1px solid var(--line)", color: "var(--accent)", background: "var(--surface)" }}
        aria-hidden="true"
      >
        <Icon size={18} strokeWidth={1.8} />
      </span>
      <h3 className="serif text-xl font-semibold" style={{ color: "var(--ink)" }}>{title}</h3>
    </div>
  );
}

export default function DevelopmentPage({ navigate }: { navigate: (id: string) => void }) {
  return (
    <>
      <PageHero
        eyebrow="Professional Development"
        title="Professional Development"
        lead="Certifications, memberships, conferences, and continuing education — kept in one scannable record, updated as each is earned."
      />
      <Shell>
        <div className="space-y-14">
          <section aria-labelledby="certs-heading">
            <SectionTitle title="Certifications & Training" sub="One panel per group, rows divided by hairlines. Add expiry dates as certifications are earned." />
            <Reveal>
              <div className="panel overflow-hidden">
                <div className="divide-hair">
                  {CERTS.map((c, i) => (
                    <div key={`${c.name}-${i}`} className="flex flex-wrap items-start justify-between gap-3 px-6 py-5 sm:px-7">
                      <div className="min-w-0">
                        <p className="flex flex-wrap items-center gap-2 font-semibold" style={{ color: "var(--ink)" }}>
                          <Award size={16} strokeWidth={1.8} style={{ color: "var(--accent-soft)" }} aria-hidden="true" />
                          {c.name}
                        </p>
                        <p className="mt-1 text-sm" style={{ color: "var(--muted)" }}>{c.org}</p>
                        <p className="mt-1 text-sm" style={{ color: "var(--muted)" }}>{c.status}</p>
                      </div>
                      <div className="flex shrink-0 flex-col items-end gap-2">
                        <span className="tnum text-sm font-semibold" style={{ color: "var(--muted)" }}>{c.year}</span>
                        <SampleTag />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </section>

          <section aria-labelledby="memberships-heading">
            <SectionTitle title="Professional Memberships" sub="Organizations and societies joined, with role and year." />
            <Reveal>
              <div className="panel overflow-hidden">
                <div className="divide-hair">
                  {MEMBERSHIPS.map((m, i) => (
                    <div key={`${m.name}-${i}`} className="flex flex-wrap items-start justify-between gap-3 px-6 py-5 sm:px-7">
                      <div className="min-w-0">
                        <p className="flex flex-wrap items-center gap-2 font-semibold" style={{ color: "var(--ink)" }}>
                          <Users size={16} strokeWidth={1.8} style={{ color: "var(--accent-soft)" }} aria-hidden="true" />
                          {m.name}
                        </p>
                        <p className="mt-1 text-sm" style={{ color: "var(--muted)" }}>{m.role}</p>
                      </div>
                      <div className="flex shrink-0 flex-col items-end gap-2">
                        <span className="tnum text-sm font-semibold" style={{ color: "var(--muted)" }}>Since {m.since}</span>
                        <SampleTag />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </section>

          <section aria-labelledby="events-heading">
            <SectionTitle title="Conferences & Seminars" sub="Events attended, and the takeaways carried back into study and practice." />
            <Reveal>
              <div className="panel overflow-hidden">
                <div className="divide-hair">
                  {EVENTS.map((e, i) => (
                    <div key={`${e.name}-${i}`} className="flex flex-wrap items-start justify-between gap-3 px-6 py-5 sm:px-7">
                      <div className="min-w-0 max-w-2xl">
                        <p className="flex flex-wrap items-center gap-2 font-semibold" style={{ color: "var(--ink)" }}>
                          <Presentation size={16} strokeWidth={1.8} style={{ color: "var(--accent-soft)" }} aria-hidden="true" />
                          {e.name}
                        </p>
                        <p className="mt-1 text-sm" style={{ color: "var(--muted)" }}>{e.org}</p>
                        <p className="mt-2 leading-relaxed" style={{ color: "var(--muted)" }}><span className="font-semibold" style={{ color: "var(--ink2)" }}>Key takeaways: </span>{e.takeaway}</p>
                      </div>
                      <div className="flex shrink-0 flex-col items-end gap-2">
                        <span className="tnum text-sm font-semibold" style={{ color: "var(--muted)" }}>{e.date}</span>
                        <SampleTag />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </section>

          <section aria-labelledby="cme-heading">
            <Reveal>
              <div className="panel p-6 sm:p-7">
                <GroupHeading icon={BookOpen} title="Continuing Education" />
                <p className="leading-relaxed" style={{ color: "var(--muted)" }}>
                  Continuing education log — add courses as you complete them, with provider, date, and earned credits.
                </p>
                <div className="divide-hair mt-5">
                  {CME_LOG.map((c, i) => (
                    <div key={`${c.course}-${i}`} className="flex flex-wrap items-start justify-between gap-3 py-4 first:pt-1 last:pb-1">
                      <div className="min-w-0">
                        <p className="font-semibold" style={{ color: "var(--ink)" }}>{c.course}</p>
                        <p className="mt-1 text-sm" style={{ color: "var(--muted)" }}>{c.provider}</p>
                        <p className="tnum mt-1 text-sm" style={{ color: "var(--muted)" }}>{c.detail}</p>
                      </div>
                      <SampleTag />
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </section>
        </div>

        <Reveal className="mt-16">
          <div className="panel flex flex-col items-start justify-between gap-5 p-6 sm:flex-row sm:items-center sm:p-7">
            <div>
              <p className="serif text-xl font-semibold" style={{ color: "var(--ink)" }}>Keeping this record current</p>
              <p className="mt-1 max-w-xl leading-relaxed" style={{ color: "var(--muted)" }}>
                Replace each sample row with the real certificate, membership, or event — name, organizer, and year — as it is earned.
              </p>
            </div>
            <button type="button" className="btn btn-primary shrink-0" onClick={() => navigate("contact")}>
              Ask about training &amp; memberships
            </button>
          </div>
        </Reveal>
      </Shell>
    </>
  );
}
