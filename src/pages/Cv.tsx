import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Check, ChevronDown, Copy, Printer } from "lucide-react";
import { CV_SECTIONS, PROFILE } from "../data/content";
import { PageHero, Reveal, SampleTag, Shell } from "../components/ui";

export default function CvPage({ navigate }: { navigate: (id: string) => void }) {
  const [copied, setCopied] = useState(false);
  const [open, setOpen] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(CV_SECTIONS.map((s) => [s.id, true])),
  );
  const reduce = useReducedMotion();
  const openBeforePrint = useRef<Record<string, boolean> | null>(null);

  // Closed sections are unmounted, so expand everything for printing, then restore.
  useEffect(() => {
    const allOpen = () => Object.fromEntries(CV_SECTIONS.map((s) => [s.id, true]));
    const beforePrint = () => {
      setOpen((prev) => {
        openBeforePrint.current = prev;
        return allOpen();
      });
    };
    const afterPrint = () => {
      if (openBeforePrint.current) setOpen(openBeforePrint.current);
      openBeforePrint.current = null;
    };
    window.addEventListener("beforeprint", beforePrint);
    window.addEventListener("afterprint", afterPrint);
    return () => {
      window.removeEventListener("beforeprint", beforePrint);
      window.removeEventListener("afterprint", afterPrint);
    };
  }, []);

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
        lead={`${PROFILE.name} — ${PROFILE.title}. A concise record of education, clinical experience, and research. Entries marked as sample should be replaced with verified details before sharing.`}
      >
        <div className="mt-5 flex flex-wrap items-center gap-2">
          <SampleTag>Sample CV — replace before sharing</SampleTag>
          <span className="text-sm" style={{ color: "var(--muted)" }}>
            {PROFILE.email} (sample) · {PROFILE.location}
          </span>
        </div>
      </PageHero>

      <Shell>
        {/* CV sections — accordion, open by default (moved from About) */}
        <Reveal>
          <div className="panel divide-hair overflow-hidden">
            {CV_SECTIONS.map((section) => {
              const expanded = !!open[section.id];
              return (
                <section key={section.id} id={`cv-${section.id}`} className="scroll-mt-20">
                  <button type="button" aria-expanded={expanded}
                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                    onClick={() => setOpen((o) => ({ ...o, [section.id]: !o[section.id] }))}>
                    <span className="serif text-xl font-semibold sm:text-2xl" style={{ color: "var(--ink)" }}>
                      {section.title}
                    </span>
                    <motion.span animate={{ rotate: expanded ? 180 : 0 }}
                      transition={reduce ? { duration: 0.1 } : { type: "spring", bounce: 0, duration: 0.35 }}
                      className="shrink-0" style={{ color: "var(--muted)" }} aria-hidden>
                      <ChevronDown size={18} />
                    </motion.span>
                  </button>
                  <AnimatePresence initial={false}>
                    {expanded && (
                      <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }}
                        transition={reduce ? { duration: 0.1 } : { type: "spring", bounce: 0, duration: 0.4 }} className="overflow-hidden">
                        <dl className="divide-hair mx-6 border-t pb-2" style={{ borderColor: "var(--line2)" }}>
                          {section.items.map(([term, value]) => (
                            <div key={term} className="grid gap-1 py-4 sm:grid-cols-[220px_1fr] sm:gap-6">
                              <dt className="text-sm font-semibold" style={{ color: "var(--muted)" }}>{term}</dt>
                              <dd className="text-[15px] leading-relaxed" style={{ color: "var(--ink)" }}>{value}</dd>
                            </div>
                          ))}
                        </dl>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </section>
              );
            })}
          </div>
        </Reveal>

        {/* Toolbar — hidden when printing */}
        <div className="print:hidden mt-6">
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
        </div>
      </Shell>
    </>
  );
}
