# Lovable Clone

A faithful front-end clone of [lovable.dev](https://lovable.dev) — the AI app builder — including the marketing site **and** the in-browser IDE/builder experience.

> This is a UI/UX clone built for demo and educational purposes. It is not affiliated with Lovable. There is no real AI backend; the builder simulates the generation flow.

## Tech stack

- [React 19](https://react.dev) + [TypeScript](https://www.typescriptlang.org/)
- [Vite](https://vite.dev) for dev/build
- [Tailwind CSS](https://tailwindcss.com) for styling
- [React Router](https://reactrouter.com) for routing

## Pages

Marketing site (shared nav + footer, signature Lovable gradient hero):

- `/` — Home (hero with chat prompt box, logo marquee, "Meet Lovable", templates, stats, CTA)
- `/pricing` — Plans (Free / Pro / Business / Enterprise), monthly–annual toggle, FAQ accordion
- `/enterprise` — Enterprise landing with quotes and audience breakdowns
- `/security` — Certifications and security pillars
- `/community` — Channels and community showcase
- `/templates` — Filterable template gallery
- `/blog` — Featured + grid of posts
- `/careers` — Values and open roles
- `/solutions/:slug` — Founders, Product Managers, Designers, Marketers, Sales, Internal Tools
- `/guides`, `/support`, `/brand` — Supporting pages
- `*` — 404

The IDE / builder (its own full-screen layout):

- `/build?prompt=...` — Chat panel with a simulated build animation, Preview/Code toggle,
  responsive device sizes (desktop/tablet/mobile), and a live generated preview that adapts
  to the prompt. Sending a new chat message re-runs the build.

## Getting started

```bash
npm install
npm run dev      # start dev server at http://localhost:5173
npm run build    # type-check + production build
npm run lint     # eslint
npm run preview  # preview the production build
```
