# Ralph & Janice — Wedding Website

A single-page wedding invitation for **Ralph & Janice**, celebrating on
**December 28, 2026** at Our Lady of Snows Parish Church (Himamaylan City) and
BIMEC Function Hall (Binalbagan), Negros Occidental.

Built with React 19, TypeScript, Vite and Tailwind CSS v4, with the React
Compiler enabled.

## Sections

- **Hero** — the full invitation cover photograph, uncropped
- **Welcome** — an introduction and a shortcut to RSVP
- **The Day** — date block with a live countdown to the ceremony
- **Prenup Photos** — the fifteen prenup photographs in the reference's editorial rhythm, with scroll parallax and a keyboard-accessible lightbox
- **Entourage** — parents, principal and secondary sponsors, and the wedding party
- **Dress Code** — attire guidance and the colour palette
- **Ceremony & Reception** — venue cards with Google Maps directions
- **Gentle Reminders** — unplugged ceremony, children, and arrival time
- **Gifts & Well Wishes**
- **With Love** — a closing message from the couple
- **RSVP** — links to the RSVP form (deadline December 15, 2026)

## Design

The visual language follows an editorial wedding-stationery style: warm cream
paper with a hand-drawn botanical texture, burgundy calligraphy headings, gold
hairlines and framed photography. Typography uses Cormorant Garamond, Pinyon
Script and Jost.

## Getting started

```bash
pnpm install
pnpm dev
```

Other scripts:

```bash
pnpm build     # type-check and production build
pnpm preview   # preview the production build
pnpm lint      # ESLint
```

## Project structure

```
src/
├── App.tsx
├── index.css              # design tokens, paper texture, shared classes
├── assets/                # photos and the botanical pattern
└── components/
    ├── InvitationHeader.tsx   # sticky bar with full navigation + scroll spy
    ├── ScrollReveal.tsx       # IntersectionObserver fade-in
    ├── SectionHeading.tsx
    ├── Ornament.tsx
    ├── Footer.tsx
    └── sections/
```

All photography lives in `src/assets` and is bundled by Vite, so no public
image paths need to be maintained.
