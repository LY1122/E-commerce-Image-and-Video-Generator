# PicFlow — One image. Every asset you need.

A TikTok-styled, high-energy Next.js demo that walks a judge through an
end-to-end AI commerce pipeline: upload one reference image, watch PicFlow
generate a full kit of product photos and a scroll-stopping 9:16 video.

> Demo / prototype build. **Every stage is mocked** — no Gemini / Seedance /
> third-party API calls are made. Pre-seeded demo assets and animated waiting
> screens recreate a realistic pipeline experience.

## Live flow

1. `/` — Three.js particle hero + 7 category cards (Nails & POD live; Toys /
   Furniture / Beauty / Books / Storage are Coming Soon).
2. `/studio?category=nails|pod` — single-page state machine:
   1. **Pick subtype** (8 nail shapes · 5 POD products)
   2. **Upload reference** (drag-drop + preview)
   3. **Image gen waiting** (3D iridescent orb + pipeline checklist)
   4. **Image result gallery** (flat · hand_1 · hand_2 for Nails · product / cover / model / digital-human for POD) with an inline _reference video URL_ field (optional)
   5. _(optional)_ **Video analysis animation** — kicks in only if a link was pasted (waveform + frame scan + scrolling trace; the composed prompt is never shown to the user)
   6. **Video gen waiting** (particle field + progress bar + live-typed Seedance script)
   7. **Video result** (9:16 autoplay loop + MP4 download + Start Over)

## Quick start

```bash
# 1. Install
npm install

# 2. Seed demo assets (copies sample images & video from reference source projects)
npm run seed

# 3. Dev
npm run dev
# → http://localhost:3000
```

`npm run seed` is idempotent — it overwrites placeholders but never deletes
files you've dropped in manually.

## Tech stack

- **Next.js 14 App Router** + TypeScript + Tailwind CSS
- **Framer Motion** for page & card transitions (with `prefers-reduced-motion` respected)
- **@react-three/fiber + three** for the hero particle field and generation orb
- **Zustand** for in-memory session state (no database)
- **No backend state** — file uploads live on the client via `URL.createObjectURL`

## Project structure

```
app/
  page.tsx                      Home — category picker + Three.js bg
  studio/
    page.tsx                    Suspense boundary
    StudioClient.tsx            State machine driving all 7 stages
  api/download/[filename]/
    route.ts                    Safe MP4 proxy for download button
components/
  three/                        ParticleField · GradientOrb
  studio/                       CategoryPicker · NailShapePicker · PODSubtypePicker
                                AssetUploader · GenerationStage · ImageResultGallery
                                VideoOptionModal · VideoAnalysisStage
                                VideoGenerationStage · VideoResultPlayer · StudioChrome
  shared/                       GlowCard · NeonButton · StepProgress · MotionProvider
lib/
  store.ts                      Zustand session store
  mock/
    nails.ts                    Nail shape catalog + mock name picker
    pod.ts                      POD subtype catalog + mock result paths
    pipeline-steps.ts           Step copy for image & video pipelines (+ script template)
    delays.ts                   Central timing knob
    videos.ts                   Demo video resolver
  types.ts                      Shared TS types
  utils.ts                      cn() · sleep · URL validation
public/demo-assets/             All mock imagery + demo videos (see below)
scripts/seed-demo-assets.sh     Idempotent seeder
```

## Demo asset conventions

The seed script (`npm run seed`) drops sample imagery into `public/demo-assets/`
so the demo runs out of the box. You can swap any file for a richer image and
the UI will pick it up on the next request.

```
public/demo-assets/
├─ nails/
│  ├─ shapes/<shape>/
│  │   hand_1.png | hand_2.png        Per-shape result grid (shown on Stage 4)
│  │   <curated thumbnail file>       Shape-picker thumbnail — filename wired in
│  │                                  lib/mock/nails.ts (each shape can have its own)
│  └─ videos/
│     └─ demo.mp4                     Nails demo video (single file, any shape)
└─ pod/
   ├─ tshirt/ · sweatshirt/ · tanktop/ · hoodie/ · baseball-hat/
   │   product.png | cover.png | model.png | digital_human.png
   └─ videos/
      ├─ default.mp4                  Shared fallback (used if subtype-specific is missing)
      └─ <subtype>.mp4                Optional per-subtype overrides
```

> The seed script is **non-destructive** — re-running `npm run seed` will only
> fill in files that are missing, never overwrite the curated imagery you've
> dropped into `public/demo-assets/`.

**Where to drop your own demo video:**

| Flow                  | Path                                                        |
| --------------------- | ----------------------------------------------------------- |
| Nails (all shapes)    | `public/demo-assets/nails/videos/demo.mp4`                  |
| POD — T-shirt         | `public/demo-assets/pod/videos/tshirt.mp4` _(optional)_     |
| POD — Sweatshirt      | `public/demo-assets/pod/videos/sweatshirt.mp4` _(optional)_ |
| POD — Tank top        | `public/demo-assets/pod/videos/tanktop.mp4` _(optional)_    |
| POD — Hoodie          | `public/demo-assets/pod/videos/hoodie.mp4` _(optional)_     |
| POD — Baseball cap    | `public/demo-assets/pod/videos/baseball-hat.mp4` _(optional)_ |
| POD — Shared fallback | `public/demo-assets/pod/videos/default.mp4`                 |

If a subtype-specific file is missing, the video result player tries the
per-subtype path first and falls back to `default.mp4`.

**Where to drop your own hero / result images:**

- `public/demo-assets/nails/shapes/<shape>/hand_1.png` — primary nail close-up
- `public/demo-assets/nails/shapes/<shape>/hand_2.png` — secondary pose
- `public/demo-assets/nails/shapes/<shape>/<thumbnail>` — shape-picker thumbnail;
  each shape can have its own filename, wired via `thumb` in `lib/mock/nails.ts`.
- `public/demo-assets/pod/<subtype>/product.png` — studio-lit flat product
- `public/demo-assets/pod/<subtype>/cover.png` — promotional cover composition
- `public/demo-assets/pod/<subtype>/model.png` — on-body model shot
- `public/demo-assets/pod/<subtype>/digital_human.png` — 9:16 lifestyle render

## Tuning the demo timing

All mock delays flow through a single multiplier. Open
`lib/mock/delays.ts`:

```ts
export const DELAY_MULTIPLIER = 1.0; // 0.4 = fast dev · 1.0 = realistic
```

Per-step durations live in `lib/mock/pipeline-steps.ts`.

## Accessibility & responsiveness

- Respects `prefers-reduced-motion` via a global MotionConfig.
- Every interactive card / button has a visible focus ring.
- Layouts collapse to 1–2 columns on mobile breakpoints.
- No autoplaying audio (video starts muted, unmute is one tap).

## Notes for swapping in real APIs later

- Image generation: replace the mock delay inside `components/studio/GenerationStage.tsx` with a streaming fetch to your Gemini-backed route and feed real result URLs into `setImageResults()`.
- Video generation: `components/studio/VideoGenerationStage.tsx` currently waits out a fixed step list — swap in a polling fetch against Seedance and let `onComplete` fire when the status flips to `completed`.
- Video analysis: `VideoAnalysisStage` is cosmetic; on real integration, kick off prompt synthesis here and stash the prompt in the Zustand store without exposing it to the user (consistent with today's UX).

## Build & ship

```bash
npm run build && npm run start
```

That's it — no DB, no auth, no env vars required for the demo mode.
