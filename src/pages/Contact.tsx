import { useMemo, useState } from "react";
import type { FormEvent } from "react";
import { Check, Copy, FlaskConical, GraduationCap, Linkedin, Mail, MapPin, Send } from "lucide-react";
import { PROFILE } from "../data/content";
import { PageHero, Reveal, SectionTitle, Shell } from "../components/ui";

type Fields = { name: string; email: string; subject: string; message: string };
type Errors = Partial<Record<keyof Fields, string>>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const EMPTY: Fields = { name: "", email: "", subject: "", message: "" };

function validateField(key: keyof Fields, value: string): string {
  const v = value.trim();
  switch (key) {
    case "name": return v.length >= 2 ? "" : "Please enter your name.";
    case "email": return EMAIL_RE.test(v) ? "" : "Please enter a valid email address.";
    case "subject": return v.length >= 3 ? "" : "Please add a short subject.";
    case "message": return v.length >= 10 ? "" : "Please write a message of at least 10 characters.";
  }
}

function validateAll(f: Fields): Errors {
  return {
    name: validateField("name", f.name),
    email: validateField("email", f.email),
    subject: validateField("subject", f.subject),
    message: validateField("message", f.message),
  };
}

const hasErrors = (e: Errors) => Object.values(e).some(Boolean);

export default function ContactPage({ navigate }: { navigate: (id: string) => void }) {
  const [fields, setFields] = useState<Fields>(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);
  const [socialNote, setSocialNote] = useState("");

  const mailto = useMemo(() => {
    const subject = encodeURIComponent(fields.subject.trim() || "Portfolio inquiry");
    const body = encodeURIComponent(
      `${fields.message.trim()}\n\n— ${fields.name.trim()}${fields.email.trim() ? ` (${fields.email.trim()})` : ""}`
    );
    return `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
  }, [fields]);

  const set = (key: keyof Fields) => (e: { target: { value: string } }) => {
    const value = e.target.value;
    setFields((f) => ({ ...f, [key]: value }));
    setErrors((err) => (err[key] ? { ...err, [key]: validateField(key, value) } : err));
  };

  const blur = (key: keyof Fields) => () =>
    setErrors((err) => ({ ...err, [key]: validateField(key, fields[key]) }));

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const errs = validateAll(fields);
    setErrors(errs);
    if (hasErrors(errs)) {
      setSubmitted(false);
      document.getElementById(Object.keys(errs).find((k) => errs[k as keyof Fields]) ?? "name")?.focus();
      return;
    }
    setSubmitted(true);
  };

  const resetForm = () => {
    setFields(EMPTY);
    setErrors({});
    setSubmitted(false);
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
      setSocialNote("Copy didn't work in this browser — the address is shown above, ready to select.");
    }
  };

  const socials = [
    { label: "LinkedIn", detail: "Professional profile", href: PROFILE.linkedin, icon: Linkedin },
    { label: "ResearchGate", detail: "Research profile", href: PROFILE.researchgate, icon: FlaskConical },
    { label: "Google Scholar", detail: "Scholarly citations", href: PROFILE.scholar, icon: GraduationCap },
  ];

  const fieldProps = (key: keyof Fields) => ({
    id: key,
    value: fields[key],
    onChange: set(key),
    onBlur: blur(key),
    className: `field${errors[key] ? " err" : ""}`,
    "aria-invalid": Boolean(errors[key]) || undefined,
    "aria-describedby": errors[key] ? `${key}-err` : undefined,
  });

  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Contact"
        lead="Questions, collaboration, or mentorship — send a message, or reach me directly through the channels below."
      />
      <Shell>
        <div className="grid gap-8 lg:grid-cols-2 lg:gap-10">
          {/* Left: contact panel */}
          <Reveal>
            <div className="panel p-6 sm:p-7">
              <SectionTitle title="Reach me directly" sub="Email is the fastest route. Profile links are placeholders until real URLs are added." />

              <div className="divide-hair">
                <div className="py-5 first:pt-0">
                  <p className="flex items-center gap-2 text-sm font-bold tracking-wide" style={{ color: "var(--ink)" }}>
                    <Mail size={16} strokeWidth={1.8} style={{ color: "var(--accent-soft)" }} aria-hidden="true" /> Email
                  </p>
                  <p className="mt-2 break-all font-semibold" style={{ color: "var(--ink)" }}>{PROFILE.email}</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    <button type="button" className="btn btn-ghost" onClick={copyEmail} aria-live="polite">
                      {copied ? <Check size={16} strokeWidth={2} aria-hidden="true" /> : <Copy size={16} strokeWidth={1.8} aria-hidden="true" />}
                      {copied ? "Copied" : "Copy email"}
                    </button>
                    <a className="btn btn-ghost" href={`mailto:${PROFILE.email}`} aria-label={`Email ${PROFILE.email}`}>
                      <Mail size={16} strokeWidth={1.8} aria-hidden="true" /> Write an email
                    </a>
                  </div>
                </div>

                <div className="py-5">
                  <p className="flex items-center gap-2 text-sm font-bold tracking-wide" style={{ color: "var(--ink)" }}>
                    <MapPin size={16} strokeWidth={1.8} style={{ color: "var(--accent-soft)" }} aria-hidden="true" /> Location
                  </p>
                  <p className="mt-2" style={{ color: "var(--muted)" }}>{PROFILE.location}</p>
                </div>

                {socials.map((s) => {
                  const isPlaceholder = !s.href || s.href === "#";
                  const row = (
                    <>
                      <span
                        className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full"
                        style={{ border: "1px solid var(--line)", color: "var(--accent)", background: "var(--surface)" }}
                        aria-hidden="true"
                      >
                        <s.icon size={17} strokeWidth={1.8} />
                      </span>
                      <span className="min-w-0">
                        <span className="block font-semibold" style={{ color: "var(--ink)" }}>{s.label}</span>
                        <span className="block text-sm" style={{ color: "var(--muted)" }}>{s.detail}</span>
                      </span>
                    </>
                  );
                  return (
                    <div key={s.label} className="py-4 first:pt-5">
                      {isPlaceholder ? (
                        <button
                          type="button"
                          className="flex w-full items-center gap-3 text-left"
                          onClick={() => setSocialNote(`Placeholder — add your real ${s.label} URL in src/data/content.ts`)}
                          aria-label={`${s.label} — placeholder, add your real profile URL in src/data/content.ts`}
                        >
                          {row}
                        </button>
                      ) : (
                        <a className="flex w-full items-center gap-3" href={s.href} target="_blank" rel="noreferrer" aria-label={`${s.label} (opens in a new tab)`}>
                          {row}
                        </a>
                      )}
                    </div>
                  );
                })}
              </div>

              {socialNote && (
                <p role="status" className="mt-2 rounded-xl px-4 py-3 text-sm leading-relaxed" style={{ border: "1px solid var(--line)", color: "var(--muted)", background: "var(--surface)" }}>
                  {socialNote}
                </p>
              )}
            </div>
          </Reveal>

          {/* Right: contact form */}
          <Reveal delay={0.08}>
            <div className="panel p-6 sm:p-7">
              {submitted ? (
                <div role="status">
                  <span
                    className="inline-flex h-12 w-12 items-center justify-center rounded-full"
                    style={{ border: "1px solid var(--line)", color: "var(--accent)", background: "var(--surface)" }}
                    aria-hidden="true"
                  >
                    <Check size={22} strokeWidth={2} />
                  </span>
                  <h2 className="serif mt-4 text-2xl font-semibold" style={{ color: "var(--ink)" }}>Message drafted</h2>
                  <p className="mt-3 leading-relaxed" style={{ color: "var(--muted)" }}>
                    Message drafted — this demo doesn't send; connect a form service or mailto. Nothing left this page, so open the draft in your own email app to send it for real.
                  </p>
                  <dl className="mt-5 space-y-1 text-sm" style={{ color: "var(--muted)" }}>
                    <div className="flex gap-2"><dt className="font-semibold" style={{ color: "var(--ink2)" }}>From:</dt><dd>{fields.name} · {fields.email}</dd></div>
                    <div className="flex gap-2"><dt className="font-semibold" style={{ color: "var(--ink2)" }}>Subject:</dt><dd>{fields.subject}</dd></div>
                  </dl>
                  <div className="mt-6 flex flex-wrap gap-3">
                    <a className="btn btn-primary" href={mailto}>
                      <Send size={16} strokeWidth={1.8} aria-hidden="true" /> Open in your email app
                    </a>
                    <button type="button" className="btn btn-ghost" onClick={resetForm}>Send another message</button>
                  </div>
                </div>
              ) : (
                <>
                  <SectionTitle title="Send a message" sub="Fields are checked as you type and on submit. Your message stays in this browser until you choose to send it." />
                  <form onSubmit={onSubmit} noValidate>
                    <div className="space-y-5">
                      <div>
                        <label htmlFor="name" className="mb-1.5 block text-sm font-bold" style={{ color: "var(--ink)" }}>Name</label>
                        <input type="text" placeholder="Your name" autoComplete="name" {...fieldProps("name")} />
                        {errors.name && <p id="name-err" className="err-text" role="alert">{errors.name}</p>}
                      </div>
                      <div>
                        <label htmlFor="email" className="mb-1.5 block text-sm font-bold" style={{ color: "var(--ink)" }}>Email</label>
                        <input type="email" placeholder="you@example.com" autoComplete="email" {...fieldProps("email")} />
                        {errors.email && <p id="email-err" className="err-text" role="alert">{errors.email}</p>}
                      </div>
                      <div>
                        <label htmlFor="subject" className="mb-1.5 block text-sm font-bold" style={{ color: "var(--ink)" }}>Subject</label>
                        <input type="text" placeholder="What is this about?" {...fieldProps("subject")} />
                        {errors.subject && <p id="subject-err" className="err-text" role="alert">{errors.subject}</p>}
                      </div>
                      <div>
                        <label htmlFor="message" className="mb-1.5 block text-sm font-bold" style={{ color: "var(--ink)" }}>Message</label>
                        <textarea rows={6} placeholder="Write your message…" style={{ resize: "vertical" }} {...fieldProps("message")} />
                        {errors.message && <p id="message-err" className="err-text" role="alert">{errors.message}</p>}
                      </div>
                    </div>
                    <div className="mt-6 flex flex-wrap items-center gap-3">
                      <button type="submit" className="btn btn-primary">
                        <Send size={16} strokeWidth={1.8} aria-hidden="true" /> Send message
                      </button>
                      <a className="btn btn-ghost" href={mailto}>Open in your email app</a>
                    </div>
                    <p className="mt-3 text-sm" style={{ color: "var(--muted)" }}>
                      Prefer your own mail app? The link above composes a draft from the fields you've filled in.
                    </p>
                  </form>
                </>
              )}
            </div>
          </Reveal>
        </div>

        <Reveal className="mt-16">
          <figure className="panel p-7 text-center sm:p-10">
            <blockquote className="serif mx-auto max-w-2xl text-xl italic leading-relaxed sm:text-2xl" style={{ color: "var(--ink)" }}>
              Thank you for taking the time to explore my professional portfolio. I welcome opportunities for academic collaboration, research, mentorship, and professional development.
            </blockquote>
            <figcaption className="mt-5 flex flex-wrap justify-center gap-3">
              <button type="button" className="btn btn-ghost" onClick={() => navigate("home")}>Back to home</button>
              <button type="button" className="btn btn-ghost" onClick={() => navigate("research")}>See research</button>
            </figcaption>
          </figure>
        </Reveal>
      </Shell>
    </>
  );
}
