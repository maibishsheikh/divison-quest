# DivisionQuest — Division Using Multiplication

A gamified, narrated Grade 2 math module teaching division as the inverse of
multiplication, built on the Numberbound five-phase architecture (Wonder →
Story → Simulate → Play → Reflect). Aligned to Singapore MOE Primary 2
Mathematics syllabus.

## Quick start

```bash
npm install
npm run dev        # http://localhost:5173
npm run build       # production build → dist/
npm run preview     # preview the production build locally
```

## What's in this module

- **Wonder** — 5 curiosity-hook questions about division, one shown per visit.
- **Story** — "Max's Mango Muddle," a 4-slide narrated story introducing fact
  families through Max, Sophie, and Flip the Fox. No artwork exists yet; each
  slide renders a placeholder frame (`src/assets/story/` is intentionally
  empty — see that folder's README for the art spec when it's ready).
- **Simulate** — three hands-on stations: Split & Share (tap-to-deal sharing),
  Flip the Fact (fact-family triangle, number pad), Division Sentence
  (fill-in-the-blank, number pad).
- **Play** — 100 procedurally generated questions across 10 question types,
  spread over 10 themed worlds (10 questions each), in 4 play modes (Guided,
  Independent, Timed, Boss Battle). Every question is generated from a single
  `genFactFamily()` helper, so every fact divides exactly — no remainders.
- **Reflect** — a 5-question recap quiz, a confidence check-in, and a summary
  of key takeaways.

## Audio pipeline

This module uses the same ElevenLabs-only narration pipeline documented in
`audio_generation_pipeline.md` (Alice voice, no browser-TTS fallback). Until
you generate real audio, `src/utils/audioMap.js` is intentionally empty and
narration silently skips — the app works perfectly fine without it.

To generate narration audio:

1. Add `VITE_ELEVENLABS_API_KEY=your_key_here` to a `.env.local` file in the
   project root.
2. Run `npm run generate-audio`. This hits the ElevenLabs API for every
   phrase in `scripts/generate_audio.js`, saves `.mp3` files to
   `public/assets/audio/`, and rewrites `src/utils/audioMap.js`.
3. If you ever edit narration text in `src/utils/narration.js`, update the
   matching entry in `scripts/generate_audio.js`'s `phrases` array, re-run
   the generator, then optionally run `npm run clean-audio` to delete any
   now-orphaned `.mp3` files.

## Project structure

```
src/
  components/        Shared UI: Button, NumberPad, ArrayGrid, FactFamilyTriangle, ...
  config/             characters.config.js, worlds.config.js, audio.config.js
  core/
    audio/            useAudio.js — playback hook
    hooks/            useKeyboard.js, useViewport.js
    questions/        questionBank.js (100-question generator), questionFactory.js
  features/
    wonder/  story/  simulate/  play/  reflect/      One folder per phase
  styles/             design-tokens.css, globals.css, themes/
  utils/              audio.js (playback engine), narration.js, audioMap.js
scripts/              generate_audio.js, clean_audio.js
```

## Deployment

Deploys cleanly to Vercel (or any static host) — `vite.config.js` uses
`base: '/'` for a root deploy. Run `npm run build` and upload `dist/`.
