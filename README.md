# The Sunshine Motel

An English-learning simulation for teenagers (A2–B1), set at a retro motel reception desk. Mobile-first, 2D, and built around the inspect-and-decide loop of *Papers, Please*.

## Modes

**Receptionist Mode**
Inspect the guest's ID, request form, and booking confirmation. Check rooms and prices on the motel computer. Talk to the guest, then decide: approve, offer another room, ask for clarification, or politely reject.

**Customer Mode**
Read your trip notes, fill in the request form, and talk to a scripted receptionist using polite phrases and short typed answers.

## How the language part works

- No AI API. Input is dialogue buttons plus short typed answers.
- A deterministic vocabulary recognizer maps words and synonyms to concepts (`kids` → `children`, `king bed` → `king_size_bed`).
- Grammar feedback comes only at the end of a shift, and only when the game is confident.
- Optional Persian help toggle on the setup screen.

## Status

| Phase | Status |
|---|---|
| Foundation, visual shell, content, receptionist flow, motel computer, recognizer, campaign | Done |
| Customer Mode | Done |
| End-of-shift report | Next |
| Offline / PWA | Planned |
| Cloudflare D1 sync | Planned |
| Classroom testing | Planned |
| Teacher dashboard | Planned |

## Tech stack

Vue 3 · TypeScript · Vite · Vue Router · Pinia · pure CSS (BEM) · Vitest · Cloudflare Workers (planned: D1, PWA)

## Getting started

```bash
pnpm install
pnpm dev          # start the dev server
pnpm test         # run unit tests
pnpm type-check   # strict TypeScript check
```

Run `pnpm type-check` before pushing. `pnpm dev` does not type-check.

## Project structure

```text
src/
├── router/        routes
├── stores/        Pinia stores (setup, campaign)
├── types/         shared TypeScript types
├── data/          rooms, customers, scenarios, campaign, vocabulary, scripts
├── services/      content access, language recognizer, storage
├── features/      booking rules, campaign flow, customer mode, receptionist mode, motel computer
├── components/    retro UI primitives
└── views/         route-level screens
worker/            Cloudflare Worker (API)
tests/             language and game-logic tests
```

Game content lives in `src/data/` and is accessed through `contentService`, never hardcoded in components.

## Documentation

Planning documents are in `docs/`: game design, technical architecture, content model, development plan, and decisions.

## Assets and license

All characters, names, and documents in the game are fictional. No license or third-party asset policy has been chosen yet.