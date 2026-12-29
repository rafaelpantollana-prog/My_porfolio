# John Rafael E. Pantollana — Medical Student Portfolio

A multi-page professional portfolio (React + TypeScript + Tailwind CSS + Framer Motion + Lucide).

## Run it
```bash
npm install
npm run dev      # local development
npm run build    # production build -> dist/
```

## Deploy rule — localhost is NOT deployed until pushed
Vercel auto-deploys every push to `master` (Production branch = `master`;
build settings are pinned in `vercel.json`, CI build check in
`.github/workflows/build.yml`). After any change:

```bash
git add -A && git commit -m "..." && git push
npm run build && npm run verify:live   # must print PASS before calling it live
```

`verify:live` compares the hashed JS/CSS in `dist/` against the live site —
if it FAILs, Vercel has not deployed this code yet (check the Deployments tab).

Never edit `dist/` directly (gitignored; Vercel rebuilds it from source).
Theme preference is per-browser `localStorage`, so your localhost dark/light
says nothing about a visitor's first load — the coded default is dark
(`src/App.tsx` + the pre-paint script in `index.html`).

## Make it yours (all sample content is labelled)
| What | Where |
|---|---|
| Name, email, links, bio, rotations, research, CV… | `src/data/content.ts` — edit the values, every page updates |
| Portrait photo | Replace `public/my_profile-2.jpeg` (file name can stay the same) |
| Real CV PDF | Drop your PDF at `public/cv.pdf`, then wire the download button on the CV page to `/cv.pdf` |
| Social links | `PROFILE.linkedin / researchgate / scholar` in `content.ts` |
| Roadmap progress | Saved automatically in the browser (local storage) — nothing to configure |

Sample rows carry a green **“Sample — replace”** tag. Replace them with real
schools, dates, certificates and publications as they become true — never
present a sample row as a verified accomplishment.

## Pages
Home · About Me · Curriculum Vitae · Clinical Journey · Research &
Publications · Activities & Leadership · Professional Development · Roadmap · Contact

The Roadmap is interactive: expand phases, set target dates, add notes and
custom milestones, mark Not started / In progress / Completed. Progress
persists after refresh on the same device.

Design: deep navy `#142B45`, ivory `#F8F7F3`, muted medical blue `#6688A6`,
soft sage `#A6B5A0`; Playfair Display headlines + Manrope body. Respects
`prefers-reduced-motion`, `prefers-reduced-transparency`, and contrast settings.
