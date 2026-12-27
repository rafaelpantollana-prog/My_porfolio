import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Check, ChevronDown, Circle, Loader2, Plus, RotateCcw, Trash2 } from "lucide-react";
import { ROADMAP_SEED, type Milestone, type Phase } from "../data/content";
import { Reveal, SampleTag, PageHero, Shell } from "../components/ui";

const KEY = "rafael-roadmap-v1";
type Status = Milestone["status"];
const STATUSES: { id: Status; label: string }[] = [
  { id: "not-started", label: "Not started" },
  { id: "in-progress", label: "In progress" },
  { id: "completed", label: "Completed" },
];

function load(): Phase[] {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) return JSON.parse(raw) as Phase[];
  } catch { /* corrupt / unavailable — fall through to seed */ }
  return ROADMAP_SEED;
}

export default function RoadmapPage() {
  const [phases, setPhases] = useState<Phase[]>(load);
  const [open, setOpen] = useState<Record<string, boolean>>({ p1: true });
  const [newText, setNewText] = useState<Record<string, string>>({});
  const reduce = useReducedMotion();

  useEffect(() => { try { localStorage.setItem(KEY, JSON.stringify(phases)); } catch { /* private mode */ } }, [phases]);

  const totals = useMemo(() => {
    let all = 0, done = 0, prog = 0;
    phases.forEach((p) => p.milestones.forEach((ms) => { all++; if (ms.status === "completed") done++; if (ms.status === "in-progress") prog++; }));
    return { all, done, prog, pct: all ? Math.round(((done + prog * 0.5) / all) * 100) : 0 };
  }, [phases]);

  const mutate = (fn: (p: Phase[]) => Phase[]) => setPhases((prev) => fn(prev));
  const patchMilestone = (phaseId: string, msId: string, patch: Partial<Milestone>) =>
    mutate((ps) => ps.map((p) => p.id !== phaseId ? p : { ...p, milestones: p.milestones.map((ms) => ms.id === msId ? { ...ms, ...patch } : ms) }));
  const removeMilestone = (phaseId: string, msId: string) =>
    mutate((ps) => ps.map((p) => p.id !== phaseId ? p : { ...p, milestones: p.milestones.filter((ms) => ms.id !== msId) }));
  const addMilestone = (phaseId: string) => {
    const text = (newText[phaseId] ?? "").trim();
    if (!text) return;
    mutate((ps) => ps.map((p) => p.id !== phaseId ? p : { ...p, milestones: [...p.milestones, { id: `c${Date.now()}`, text, status: "not-started" as Status, targetDate: "", note: "" }] }));
    setNewText((s) => ({ ...s, [phaseId]: "" }));
  };

  return (
    <>
      <PageHero eyebrow="Medical Career Roadmap" title="From medical student to specialist"
        lead="A living plan, not a claim of finished work. Click a phase, set target dates, jot notes, and mark milestones as you go — progress saves on this device automatically." />

      <Shell>
        {/* Overall progress */}
        <Reveal>
          <div className="panel p-6 sm:p-8">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="text-sm font-semibold" style={{ color: "var(--muted)" }}>Overall roadmap completion</p>
                <p className="serif tnum mt-1 text-5xl font-semibold" style={{ color: "var(--ink)" }}>{totals.pct}<span className="text-2xl" style={{ color: "var(--muted)" }}>%</span></p>
              </div>
              <div className="tnum flex flex-wrap gap-x-4 gap-y-1 text-sm" style={{ color: "var(--muted)" }}>
                <span><strong className="text-base" style={{ color: "var(--ink)" }}>{totals.done}</strong> completed</span>
                <span><strong className="text-base" style={{ color: "var(--ink)" }}>{totals.prog}</strong> in progress</span>
                <span><strong className="text-base" style={{ color: "var(--ink)" }}>{totals.all}</strong> milestones</span>
              </div>
            </div>
            <div className="mt-5 h-2.5 overflow-hidden rounded-full" style={{ background: "var(--line2)" }} role="progressbar" aria-valuenow={totals.pct} aria-valuemin={0} aria-valuemax={100} aria-label="Roadmap completion">
              <motion.div className="h-full rounded-full"
                style={{ background: "var(--progress)" }}
                initial={{ width: 0 }} animate={{ width: `${totals.pct}%` }}
                transition={reduce ? { duration: 0.1 } : { type: "spring", bounce: 0, duration: 0.6 }} />
            </div>
            <div className="mt-4 flex flex-wrap items-center gap-3">
              <SampleTag>Your plan — mark as you grow</SampleTag>
              <button className="btn btn-ghost !min-h-9 !px-3 text-sm"
                onClick={() => { if (window.confirm("Reset the roadmap to the starting plan? Your marks on this device will be cleared.")) { setPhases(ROADMAP_SEED); try { localStorage.removeItem(KEY); } catch { /* noop */ } } }}>
                <RotateCcw size={15} /> Reset roadmap
              </button>
            </div>
          </div>
        </Reveal>

        {/* Timeline */}
        <div className="relative mt-12">
          <div className="absolute bottom-2 left-[27px] top-2 w-px sm:left-[35px]" style={{ background: "var(--line)" }} aria-hidden />
          <div className="space-y-5">
            {phases.map((phase, i) => {
              const done = phase.milestones.filter((x) => x.status === "completed").length;
              const prog = phase.milestones.filter((x) => x.status === "in-progress").length;
              const pct = phase.milestones.length ? Math.round(((done + prog * 0.5) / phase.milestones.length) * 100) : 0;
              const expanded = !!open[phase.id];
              return (
                <Reveal key={phase.id} delay={Math.min(i * 0.04, 0.2)}>
                  <div className="relative flex gap-4 sm:gap-6">
                    <div className={`serif z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-full border text-lg font-semibold sm:h-[72px] sm:w-[72px] sm:text-xl ${done === phase.milestones.length && phase.milestones.length ? "" : ""}`}
                      style={{
                        background: pct === 100 ? "var(--solid)" : "var(--surface)", color: pct === 100 ? "var(--solid-text)" : "var(--ink)",
                        borderColor: "var(--line)", boxShadow: "var(--shadow)", fontVariantNumeric: "tabular-nums",
                      }} aria-hidden>{phase.num}</div>

                    <div className="panel card-hover min-w-0 flex-1 overflow-hidden">
                      <button className="flex w-full items-center justify-between gap-4 p-5 text-left sm:p-6" aria-expanded={expanded}
                        onClick={() => setOpen((o) => ({ ...o, [phase.id]: !o[phase.id] }))}>
                        <span className="min-w-0">
                          <span className="serif block text-xl font-semibold sm:text-2xl" style={{ color: "var(--ink)" }}>{phase.title}</span>
                          <span className="mt-1 block text-sm" style={{ color: "var(--muted)" }}>{phase.subtitle}</span>
                          <span className="tnum mt-2 block text-sm font-semibold" style={{ color: "var(--accent)" }}>
                            {done}/{phase.milestones.length} completed · {pct}%
                          </span>
                        </span>
                        <motion.span animate={{ rotate: expanded ? 180 : 0 }} transition={reduce ? { duration: 0.1 } : { type: "spring", bounce: 0, duration: 0.35 }} className="shrink-0" style={{ color: "var(--muted)" }}>
                          <ChevronDown size={20} />
                        </motion.span>
                      </button>
                      <div className="mx-5 h-1.5 overflow-hidden rounded-full sm:mx-6" style={{ background: "var(--line2)" }}>
                        <div className="h-full rounded-full transition-all duration-500" style={{ width: `${pct}%`, background: "var(--progress)" }} />
                      </div>

                      <AnimatePresence initial={false}>
                        {expanded && (
                          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }}
                            transition={reduce ? { duration: 0.1 } : { type: "spring", bounce: 0, duration: 0.4 }} className="overflow-hidden">
                            <div className="divide-hair px-5 py-2 sm:px-6">
                              {phase.milestones.map((ms) => (
                                <div key={ms.id} className="py-4">
                                  <div className="flex items-start gap-3">
                                    <span className="mt-0.5 shrink-0" aria-hidden style={{ color: ms.status === "completed" ? "#5b7a5e" : ms.status === "in-progress" ? "var(--accent)" : "var(--muted)" }}>
                                      {ms.status === "completed" ? <Check size={18} /> : ms.status === "in-progress" ? <Loader2 size={18} /> : <Circle size={18} />}
                                    </span>
                                    <p className="min-w-0 flex-1 font-medium" style={{ color: ms.status === "completed" ? "var(--muted)" : "var(--ink)", textDecoration: ms.status === "completed" ? "line-through" : "none" }}>{ms.text}</p>
                                    <button className="shrink-0 rounded-lg p-1.5 transition-colors hover:text-red-700" style={{ color: "var(--muted)" }}
                                      aria-label={`Remove milestone: ${ms.text}`} onClick={() => removeMilestone(phase.id, ms.id)}><Trash2 size={16} /></button>
                                  </div>
                                  <div className="mt-3 flex flex-wrap items-center gap-2 pl-7">
                                    <div className="inline-flex max-w-full flex-wrap rounded-full border p-0.5" style={{ borderColor: "var(--line)", background: "var(--bg)" }} role="group" aria-label={`Status for ${ms.text}`}>
                                      {STATUSES.map((s) => (
                                        <button key={s.id} onClick={() => patchMilestone(phase.id, ms.id, { status: s.id })} aria-pressed={ms.status === s.id}
                                          className="rounded-full px-2.5 py-1 text-xs font-semibold transition-colors sm:px-3"
                                          style={ms.status === s.id ? { background: "var(--solid)", color: "var(--solid-text)" } : { color: "var(--muted)" }}>{s.label}</button>
                                      ))}
                                    </div>
                                    <label className="flex items-center gap-2 text-xs font-semibold" style={{ color: "var(--muted)" }}>
                                      Target
                                      <input type="date" className="field !min-h-9 !w-auto !px-2.5 !py-1 text-sm" value={ms.targetDate}
                                        onChange={(e) => patchMilestone(phase.id, ms.id, { targetDate: e.target.value })} aria-label={`Target date for ${ms.text}`} />
                                    </label>
                                  </div>
                                  <textarea className="field mt-3 ml-7 !w-[calc(100%-1.75rem)] resize-y text-sm" rows={2} value={ms.note} placeholder="Note to self — resources, requirements, reflections…"
                                    onChange={(e) => patchMilestone(phase.id, ms.id, { note: e.target.value })} aria-label={`Note for ${ms.text}`} />
                                </div>
                              ))}
                              {phase.milestones.length === 0 && <p className="py-4 text-sm" style={{ color: "var(--muted)" }}>No milestones yet — add your first one below.</p>}

                              <div className="flex gap-2 py-4">
                                <input className="field" value={newText[phase.id] ?? ""} placeholder={`Add a ${phase.title} milestone…`}
                                  onChange={(e) => setNewText((s) => ({ ...s, [phase.id]: e.target.value }))}
                                  onKeyDown={(e) => { if (e.key === "Enter") addMilestone(phase.id); }} aria-label="New milestone text" />
                                <button className="btn btn-primary shrink-0" onClick={() => addMilestone(phase.id)}><Plus size={16} /> Add</button>
                              </div>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>

        <Reveal className="mt-10">
          <p className="max-w-2xl text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
            Progress is stored only in this browser (local storage) — it stays after a refresh but does not sync across devices. Export a screenshot for applications, or keep this page as your private planning companion. Deadlines you set here are targets you choose, not commitments made by anyone else.
          </p>
        </Reveal>
      </Shell>
    </>
  );
}
