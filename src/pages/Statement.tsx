import { PROFILE, STATEMENT } from "../data/content";
import { PageHero, Portrait, Reveal, Shell } from "../components/ui";

export default function StatementPage({ navigate }: { navigate: (id: string) => void }) {
  const [first, second, ...rest] = STATEMENT;

  return (
    <>
      <PageHero
        eyebrow="Personal Statement"
        title="Personal Statement"
        lead="Why medicine, why this path — stated plainly, in my own words."
      />
      <Shell>
        <div className="grid gap-10 lg:grid-cols-[300px_minmax(0,1fr)] lg:gap-14">
          <Reveal className="lg:sticky lg:top-6 lg:self-start">
            <Portrait ratio="aspect-square" />
            <p className="serif mt-5 text-center text-lg font-semibold" style={{ color: "var(--ink)" }}>{PROFILE.name}</p>
            <p className="mt-1 text-center text-sm" style={{ color: "var(--muted)" }}>{PROFILE.title}</p>
          </Reveal>

          <Reveal delay={0.08}>
            <article className="max-w-2xl">
              {first && (
                <p
                  className="serif text-2xl font-medium leading-relaxed first-letter:float-left first-letter:mr-3 first-letter:text-6xl first-letter:font-semibold first-letter:leading-[0.85] sm:text-[1.7rem]"
                  style={{ color: "var(--ink)" }}
                >
                  {first}
                </p>
              )}

              {second && (
                <blockquote
                  className="serif mt-9 border-l-2 py-1 pl-6 text-xl italic leading-relaxed sm:text-2xl"
                  style={{ borderColor: "var(--accent-soft)", color: "var(--ink)" }}
                >
                  {second}
                </blockquote>
              )}

              {rest.map((p, i) => (
                <p key={i} className="mt-7 text-lg leading-relaxed" style={{ color: "var(--muted)" }}>{p}</p>
              ))}

              <div className="mt-12">
                <p className="text-sm font-bold tracking-wide" style={{ color: "var(--muted)" }}>Sincerely,</p>
                <p className="serif mt-2 text-3xl italic" style={{ color: "var(--ink)" }}>{PROFILE.name}</p>
                <p className="mt-1 text-sm" style={{ color: "var(--muted)" }}>{PROFILE.title}</p>
              </div>

              <p className="mt-12 border-t pt-5 text-sm leading-relaxed" style={{ borderColor: "var(--line2)", color: "var(--muted)" }}>
                Editable in <code className="tnum">src/data/content.ts</code> — the <code className="tnum">STATEMENT</code> array. Replace each paragraph with your own words.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <button type="button" className="btn btn-ghost" onClick={() => navigate("about")}>About me</button>
                <button type="button" className="btn btn-primary" onClick={() => navigate("contact")}>Get in touch</button>
              </div>
            </article>
          </Reveal>
        </div>
      </Shell>
    </>
  );
}
