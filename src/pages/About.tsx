import { ABOUT, PROFILE } from "../data/content";
import { PageHero, Portrait, Reveal, Shell } from "../components/ui";

export default function AboutPage({ navigate }: { navigate: (id: string) => void }) {
  const [first, second, ...rest] = ABOUT.bio;

  return (
    <>
      <PageHero
        eyebrow="About Me"
        title="About Me"
        lead="Why medicine, why this path — stated plainly, in my own words."
      />
      <Shell>
        <div className="grid gap-10 lg:grid-cols-[300px_minmax(0,1fr)] lg:gap-14">
          <Reveal className="lg:sticky lg:top-6 lg:self-start">
            <Portrait ratio="aspect-square" />
            <p className="serif mt-5 text-center text-lg font-semibold" style={{ color: "var(--ink)" }}>{PROFILE.name}</p>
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

            </article>
          </Reveal>
        </div>

        <ul className="mt-12 flex w-full flex-wrap gap-3" aria-label="Profile highlights">
          {[...PROFILE.stats.map((s) => s.value), "Psychology Graduate"].map((badge) => (
            <li key={badge} className="tag tag-glass flex-[1_1_45%] justify-center text-center sm:flex-1">{badge}</li>
          ))}
        </ul>
      </Shell>
    </>
  );
}
