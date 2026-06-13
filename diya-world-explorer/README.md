# Ansley Diya — World Explorer

A cinematic, gamified portfolio built as an **interactive travel documentary**. Instead of scrolling a résumé, visitors fly around a 3D globe and land in six real-world destinations, each mapping to a chapter of the career. A claymorphism explorer mascot travels along, an Explorer Passport fills with visa stamps and souvenirs, and XP/ranks/achievements reward exploration.

Built with **React + Vite**, **React Three Fiber** (Three.js), **@react-three/drei**, and **GSAP ScrollTrigger**. No paid assets, no external 3D model files — the globe, mascot, weather and vehicles are all generated procedurally.

---

## The journey

| Stop | Destination | Chapter | Weather | Arrival vehicle |
|------|-------------|---------|---------|-----------------|
| 01 | **Tokyo** | Learning & Growth (education + skills) | Sakura drift | ✈ Plane |
| 02 | **New York** | Projects & Innovation (flagship builds) | Light rain | 🚆 Train |
| 03 | **Paris** | Creativity & Writing (TEDx essays) | Golden dusk | 🚢 Ship |
| 04 | **Singapore** | Career & Achievements (experience + trophies) | Tropical night | 🚁 Helicopter |
| 05 | **The Savanna** | Adventure & Exploration (about + experiments) | Heat haze | 🚙 Jeep |
| 06 | **Iceland** | Future Vision & Ambitions (vision + contact) | Aurora | 🌀 Portal |

All résumé content — experience, every project, skills, education, achievements, certifications and the published articles — is preserved verbatim in `src/data/`.

---

## Getting started

```bash
npm install
npm run dev      # local dev server at http://localhost:5173
npm run build    # production build to /dist
npm run preview  # preview the production build
```

> Requires Node 18+.

---

## Project structure

```
src/
├── main.jsx                 # entry — mounts <App> inside <GameProvider>
├── App.jsx                  # composition: canvas + HUD + sections + global hooks
├── styles/
│   └── global.css           # design tokens + all layout/UI styling
├── data/                    # ALL content lives here (single source of truth)
│   ├── profile.js           #   identity, summary, stats, contact, vision
│   ├── destinations.js      #   the six places (coords, palette, weather, vehicle)
│   ├── experience.js        #   professional flight log
│   ├── projects.js          #   flagship expeditions + experimental field logs
│   ├── skills.js            #   proficiency groups
│   ├── education.js         #   schools + scores
│   ├── achievements.js      #   trophies
│   ├── certifications.js    #   marquee
│   ├── articles.js          #   TEDx essays
│   └── gamification.js      #   XP economy, ranks, badges, secrets
├── lib/
│   ├── math.js              # lat/lng → vector, great-circle arcs, easing
│   ├── audio.js             # generated ambient soundscapes (Web Audio)
│   ├── storage.js           # localStorage progress persistence
│   └── burst.js             # DOM particle bursts
├── hooks/
│   ├── useScrollProgress.js # rAF-throttled scroll 0..1
│   ├── useActiveDestination.js # IntersectionObserver → palette/audio/weather/visa
│   ├── useReveal.js         # GSAP scroll-reveal for .rv elements
│   ├── useReducedMotion.js  # honors prefers-reduced-motion everywhere
│   ├── useLocalClock.js     # live local time per timezone
│   ├── useEasterEggs.js     # Konami code, name typing, night owl
│   └── useFlyTo.js          # globe pin click → smooth scroll
├── state/
│   └── GameContext.jsx      # XP, visits, souvenirs, badges, journal, mascot mood
├── scenes/                  # the fixed full-screen 3D world
│   ├── ExplorerCanvas.jsx   # R3F <Canvas>: rig, fog, lighting, orchestration
│   ├── Globe.jsx            # interactive planet: pins, arcs, drag-spin, click-to-fly
│   ├── ClayCharacter.jsx    # procedural claymorphism mascot + animation states
│   ├── Weather.jsx          # per-destination particle systems
│   ├── TransitionVehicles.jsx # plane/train/ship/heli/jeep/portal fly-throughs
│   └── shaders/
│       ├── atmosphere.js    # fresnel atmosphere rim shader
│       └── clayMaterial.js  # clay physical-material factory + palette
├── components/              # reusable UI
│   ├── Hud.jsx, Itinerary.jsx, Toasts.jsx, Passport.jsx
│   ├── ProgressRing.jsx, SoundToggle.jsx
│   ├── TiltCard.jsx, MagneticButton.jsx, Counter.jsx, SkillBar.jsx
│   ├── Mission.jsx          # unlockable project "expedition" card
│   ├── Souvenir.jsx, Secret.jsx
│   └── CityArt.jsx          # bespoke per-city SVG skylines
└── sections/                # one component per destination
    ├── Hero.jsx, DestinationGate.jsx, DestHead.jsx
    ├── Tokyo.jsx, NewYork.jsx, Paris.jsx, Singapore.jsx, Safari.jsx, Iceland.jsx
    └── Footer.jsx
```

---

## Gamification systems

- **Explorer Passport** (bottom-right) — identity page, visa stamps, souvenir shelf, live travel journal.
- **XP + ranks** — Tourist → Backpacker → Wayfarer → Globetrotter → Pathfinder → Voyager Elite → Legend of the Atlas.
- **Visa stamps** — earned automatically on first arrival at each destination.
- **Collectible souvenirs** — one hidden floating object per section; collect all six for *Master Collector*.
- **Achievement unlocks** — Navigator, Architect, World Complete, and more, surfaced as toasts.
- **Secret locations** — three easy-to-miss hotspots (koi pond, café cat, puffin); find all for *Cartographer*.
- **World completion tracker** — the HUD ring fills as you collect across 16 total collectibles.
- **Easter eggs** — the Konami code, typing `diya`, exploring after midnight, and a lonely footer star.
- Progress **persists** across reloads via `localStorage`.

The mascot reacts to all of it: idle breathing, discovery lean when you reach a new place, and a celebratory spin when you collect or unlock something.

---

## Customising

- **Edit content** → just change the files in `src/data/`. Nothing else needs touching.
- **Recolor a destination** → `accent` / `accentSoft` in `destinations.js` (also drives lighting, atmosphere, weather tint).
- **Change the mascot's look** → palette in `src/scenes/shaders/clayMaterial.js` (`CLAY`).
- **Swap a city skyline** → the SVG in `src/components/CityArt.jsx`.

---

## Deploying to GitHub Pages

For a user/organization page (`diyavictor.github.io`), keep `base: '/'` in `vite.config.js`, then:

```bash
npm run build
# publish the contents of /dist to the gh-pages branch (or your Pages source)
```

A ready-to-use GitHub Action is included at `.github/workflows/deploy.yml` — push to `main` and it builds and deploys `/dist` automatically. If you deploy under a sub-path (`<user>.github.io/<repo>/`), set `base: '/<repo>/'` first.

---

## Accessibility & performance

- Full `prefers-reduced-motion` support — particle systems, the floating mascot, marquees and reveals all calm down or stop.
- Skip link, semantic landmarks, ARIA labels, keyboard-dismissable passport.
- Adaptive DPR and reduced particle counts on touch devices; the WebGL loop pauses logic when the hero is offscreen.

---

## Note on the mascot

The clay explorer is a **stylized, original mascot** — long dark wavy hair, warm skin tone and a maroon top — evoking the portfolio owner's look without reproducing a photographic likeness. It's modeled entirely from Three.js primitives (no scanned or imported face data).

© 2026 Ansley Diya. All rights reserved.
