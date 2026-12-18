import { useState } from "react";
import { Check, Copy, FileText, Printer } from "lucide-react";
import { CV_SECTIONS, PROFILE } from "../data/content";
import { PageHero, Reveal, SampleTag, SectionTitle, Shell } from "../components/ui";

export default function CvPage({ navigate }: { navigate: (id: string) => void }) {
  const [copied, setCopied] = useState(false);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  return (
    <>
      <PageHero
        eyebrow="Curriculum Vitae"
        title="Curriculum Vitae"
        lead={`${PROFILE.name} — ${PROFILE.title}. A concise record of education, clinical experience, research, and skills. Entries marked as sample should be replaced with verified details before sharing.`}
      >
        <div className="mt-5 flex flex-wrap items-center gap-2">
          <SampleTag>Sample CV — replace before sharing</SampleTag>
          <span className="text-sm" style={{ color: "var(--muted)" }}>
            {PROFILE.email} (sample) · {PROFILE.location}
          </span>
        </div>
      </PageHero>

      <Shell>
        {/* Toolbar — hidden when printing */}
        <div className="print:hidden">
          <Reveal>
            <div className="panel flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex flex-wrap gap-3">
                <button type="button" className="btn btn-primary" onClick={() => window.print()}>
                  <Printer size={17} aria-hidden /> Download / print CV (sample)
                </button>
                <button type="button" className="btn btn-ghost" onClick={copyEmail} aria-live="polite">
                  {copied ? <Check size={17} aria-hidden /> : <Copy size={17} aria-hidden />}
                  {copied ? "Copied" : "Copy email"}
                </button>
              </div>
              <p className="max-w-sm text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
                Replace the sample with your real PDF: drop it in{" "}
                <code className="font-semibold" style={{ color: "var(--ink)" }}>public/cv.pdf</code> and link it here.
              </p>
            </div>
          </Reveal>

          {/* Section sub-navigation */}
          <nav aria-label="CV sections" className="glass sticky top-3 z-20 mt-4 rounded-full border px-3 py-2" style={{ borderColor: "var(--line2)" }}>
            <ul className="flex flex-wrap items-center gap-x-1 gap-y-1">
              {CV_SECTIONS.map((section) => (
                <li key={section.id}>
                  <a href={`#cv-${section.id}`} className="tag transition-colors hover:text-[var(--ink)]">
                    {section.title}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="mt-10 space-y-8">
          {CV_SECTIONS.map((section, index) => (
            <section key={section.id} id={`cv-${section.id}`} className="scroll-mt-20">
              <Reveal delay={Math.min(index * 0.04, 0.2)}>
                <div className="panel overflow-hidden">
                  <div className="flex flex-wrap items-baseline justify-between gap-3 px-6 pt-6 pb-4">
                    <h2 className="serif text-xl font-semibold sm:text-2xl" style={{ color: "var(--ink)" }}>
                      {section.title}
                    </h2>
                    <SampleTag>Sample — replace</SampleTag>
                  </div>
                  <dl className="divide-hair">
                    {section.items.map(([term, value]) => (
                      <div key={term} className="grid gap-1 px-6 py-4 sm:grid-cols-[220px_1fr] sm:gap-6">
                        <dt className="text-sm font-semibold" style={{ color: "var(--muted)" }}>{term}</dt>
                        <dd className="text-[15px] leading-relaxed" style={{ color: "var(--ink)" }}>{value}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </Reveal>
            </section>
          ))}
        </div>

        <div className="print:hidden mt-12">
          <SectionTitle
            title="Continue exploring"
            sub="The fuller stories behind these headings live on the clinical and research pages."
          />
          <Reveal>
            <div className="flex flex-wrap gap-3">
              <button type="button" className="btn btn-ghost" onClick={() => navigate("clinical")}>
                <FileText size={17} aria-hidden /> View clinical journey
              </button>
              <button type="button" className="btn btn-ghost" onClick={() => navigate("research")}>
                View research &amp; publications
              </button>
            </div>
          </Reveal>
        </div>
      </Shell>
    </>
  );
}
