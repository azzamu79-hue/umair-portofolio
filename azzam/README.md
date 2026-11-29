# Umair — personal site

Next.js 16 · TypeScript · Tailwind CSS 4. One page: Hero, About, Running, Coaching, Notes, Contact.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start   # production
```

Deploy: push to GitHub and import the repo on Vercel (no settings needed).

## Editing content

All words and data live in `src/content/` — you rarely need to touch components.

| File | What's in it |
| --- | --- |
| `site.ts` | Name, roles, location, **site URL** (set this after deploying), Instagram and email (a line to add Threads is commented out) |
| `running.ts` | `records` (big numbers), `races` (race log — add a row, optionally with a photo), `raceWork`, `stories` (set `body` to write "My first trail race") |
| `coaching.ts` | The five principles (first draft — rewrite in your voice), where you coach, qualifications |
| `notes.ts` | Notes. Empty for now, so the section shows "Nothing published yet". A copy-paste template is at the top of the file |

Photos are in `public/images/`. To swap one, replace the file with the same name, or add a new file and point to it in the content file.

**Still to do**

- Real domain (`site.ts → url`). Threads, if you want it (`site.ts`).
- Real notes. (The first trail race story, "Virgin Trail", is in `running.ts → stories`.)

## Structure

```
src/
  app/            layout (fonts, SEO, JSON-LD), page, sitemap, robots
  components/     Nav, Reveal, Photo, RaceLog, SectionMark
  components/sections/   Hero, About, Running, Coaching, Notes, Contact
  content/        all editable text and data
```

Motion is CSS-only (reveal on scroll, headline rise, photo hover) and switches off for users who prefer reduced motion. Two typefaces (Inter Tight, Instrument Serif for a few accents), self-hosted via Fontsource.
