import { useMemo, useState } from "react";
import { FileText, Link2, Users } from "lucide-react";
import { RESEARCH, RESEARCH_TAGS } from "../data/content";
import { PageHero, Reveal, SampleTag, SectionTitle, Shell } from "../components/ui";

const ALL = "All";

const COLLABORATIONS = [
  { label: "Research mentors", detail: "Replace with real names, departments, and what each mentor supervised." },
  { label: "Research group / unit", detail: "Replace with your laboratory, research unit, or student research circle — and your role in it." },
  { label: "Venues & conferences", detail: "Replace with real colloquia, conferences, and journals where your work has appeared or been presented." },
];

function statusStyle(status: string): React.CSSProperties | undefined {
  if (status.toLowerCase().includes("ongoing")) {
    return { background: "rgba(166,181,160,.35)", borderColor: "rgba(166,181,160,.6)", color: "#3d5440" };
  }
  return undefined;
}

export default function ResearchPage({ navigate }: { navigate: (id: string) => void }) {
  const [activeTag, setActiveTag] = useState<string>(ALL);
  const [noteFor, setNoteFor] = useState<string | null>(null);

  const visible = useMemo(
    () => (activeTag === ALL ? RESEARCH : RESEARCH.filter((item) => item.tag === activeTag)),
    [activeTag],
  );

  return (
    <>
      <PageHero
        eyebrow="Research & Publications"
        title="Research & Publications"
        lead="An academic profile in progress: questions worth asking, work underway, and — eventually — work published. Everything here is sample until real citations replace it."
      >
        <div className="mt-5 flex flex-wrap items-center gap-2">
          <SampleTag>Sample projects — replace with real citations</SampleTag>
          <span className="text-sm" style={{ color: "var(--muted)" }}>
            No fake citations: titles, authors, venues, and years below are placeholders.
          </span>
        </div>
      </PageHero>

      <Shell>
        {/* Interest tags / filter */}
        <SectionTitle
          title="Research interests"
          sub="Select a tag to filter the projects below. “All” shows everything currently listed."
        />
        <Reveal>
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter research by interest">
            {[ALL, ...RESEARCH_TAGS].map((tag) => {
              const active = tag === activeTag;
              return (
                <button
                  key={tag}
                  type="button"
                  aria-pressed={active}
                  onClick={() => {
                    setActiveTag(tag);
                    setNoteFor(null);
                  }}
                  className="tag cursor-pointer transition-colors"
                  style={
                    active
                      ? { background: "var(--ink)", borderColor: "var(--ink)", color: "var(--surface)" }
                      : undefined
                  }
                >
                  {tag}
                </button>
              );
            })}
          </div>
          <p className="tnum mt-3 text-sm" style={{ color: "var(--muted)" }} aria-live="polite">
            Showing {visible.length} of {RESEARCH.length} projects{activeTag !== ALL ? ` tagged “${activeTag}”` : ""}.
          </p>
        </Reveal>

        {/* Research cards */}
        <div className="mt-8 grid gap-5 lg:grid-cols-2">
          {visible.map((item, index) => {
            const noteOpen = noteFor === item.title;
            return (
              <Reveal key={item.title} delay={Math.min(index * 0.05, 0.2)} className="h-full">
                <article className="panel card-hover flex h-full flex-col p-6">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <h3 className="serif max-w-md text-xl font-semibold leading-snug" style={{ color: "var(--ink)" }}>
                      {item.title}
                    </h3>
                    <span className="tag shrink-0" style={statusStyle(item.status)}>{item.status}</span>
                  </div>

                  <p className="mt-2 text-sm" style={{ color: "var(--ink2)" }}>{item.authors}</p>
                  <p className="mt-1 text-sm" style={{ color: "var(--muted)" }}>
                    {item.venue} · <span className="tnum">{item.year}</span>
                  </p>

                  <p className="mt-3 text-[15px] leading-relaxed" style={{ color: "var(--muted)" }}>
                    {item.abstract}
                  </p>

                  <div className="mt-4 flex flex-wrap items-center gap-2">
                    <span className="tag">{item.tag}</span>
                    <SampleTag>Sample project</SampleTag>
                  </div>

                  <div className="mt-auto pt-5">
                    <button
                      type="button"
                      className="btn btn-ghost"
                      aria-expanded={noteOpen}
                      onClick={() => setNoteFor(noteOpen ? null : item.title)}
                    >
                      <FileText size={16} aria-hidden /> PDF / link — coming soon
                    </button>
                    {noteOpen && (
                      <p className="mt-3 flex items-start gap-2 text-sm leading-relaxed" style={{ color: "var(--muted)" }} role="note">
                        <Link2 size={15} className="mt-0.5 shrink-0" aria-hidden />
                        <span>
                          No PDF or link yet. Replace this sample project with a real citation, then link the
                          published article, poster, or preprint here.
                        </span>
                      </p>
                    )}
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>

        {visible.length === 0 && (
          <Reveal>
            <div className="panel mt-8 p-6 text-center">
              <p className="serif text-lg font-semibold" style={{ color: "var(--ink)" }}>
                No projects tagged “{activeTag}” yet
              </p>
              <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
                This interest is on the list, but no sample project carries the tag. Add a project in{" "}
                <code style={{ color: "var(--ink)" }}>src/data/content.ts</code> with this tag, or browse everything
                under “All”.
              </p>
              <button
                type="button"
                className="btn btn-ghost mt-4"
                onClick={() => {
                  setActiveTag(ALL);
                  setNoteFor(null);
                }}
              >
                Show all projects
              </button>
            </div>
          </Reveal>
        )}

        {/* Collaborations */}
        <div className="mt-16">
          <SectionTitle
            title="Collaborations & venues"
            sub="The people and places behind the work. Placeholder rows — replace each one with real mentors, groups, and venues."
          />
          <Reveal>
            <div className="panel overflow-hidden">
              <div className="flex flex-wrap items-center justify-between gap-3 px-6 pt-5 pb-1">
                <p className="inline-flex items-center gap-2 text-sm font-semibold" style={{ color: "var(--ink)" }}>
                  <Users size={16} aria-hidden /> Collaborations &amp; venues
                </p>
                <SampleTag>Placeholder — replace</SampleTag>
              </div>
              <dl className="divide-hair">
                {COLLABORATIONS.map((row) => (
                  <div key={row.label} className="grid gap-1 px-6 py-4 sm:grid-cols-[220px_1fr] sm:gap-6">
                    <dt className="text-sm font-semibold" style={{ color: "var(--muted)" }}>{row.label}</dt>
                    <dd className="text-[15px] leading-relaxed" style={{ color: "var(--ink)" }}>{row.detail}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </Reveal>
          <p className="mt-3 text-sm" style={{ color: "var(--muted)" }}>
            To update this section, replace the placeholder rows above with real mentors, groups, and venues — no
            sample names are presented as real affiliations.
          </p>
        </div>

        <Reveal className="mt-12">
          <div className="flex flex-wrap gap-3">
            <button type="button" className="btn btn-ghost" onClick={() => navigate("cv")}>
              See research on the CV
            </button>
            <button type="button" className="btn btn-ghost" onClick={() => navigate("contact")}>
              Ask about research
            </button>
          </div>
        </Reveal>
      </Shell>
    </>
  );
}
