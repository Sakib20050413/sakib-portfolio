# DESIGN.md — Sakib Portfolio (Hybrid Cosmos Obsidian × Moncy 3D Studio)

## 1. Visual Philosophy & Positioning
- **Direction:** Hybrid of **Cosmos Studio** (*painting with light on a matte obsidian canvas, real hardware 3D product art direction, editorial confidence*) and **MoncyDev × Dennis Snellenberg** (*scroll-driven Three.js 3D spatial narrative, smooth Lenis inertia, magnetic controls, hover-preview project directory*).
- **Visitor Modes:**
  - *Experience Mode* on public `/` (real artifacts & 3D engineering core lead; chrome recedes).
  - *Read Mode* on `/cv/` (pure ATS-parseable single-column print/PDF layout).
  - *Operate Mode* on secret `/studio-7f3k/` Django Admin CMS.
- **Zero-AI-Slop Guarantees (Strictly Enforced):**
  - Zero `#6366f1` indigo/purple glow gradients or cyberpunk neon rainbows.
  - Zero emoji icons — crisp monochrome `1.5px` stroke SVGs exclusively.
  - Zero fake macOS traffic-light boxes or dummy code snippets standing in for screenshots — every flagship card uses real verified live screenshots or real Blender 5.3.0 studio renders.
  - Zero fabricated proficiency percentage bars or unverified metrics.

## 2. Color System (WCAG 2.2 AA/AAA Verified)
### Dark Mode (Default — Architectural Obsidian)
| Token | Value | Usage | Contrast vs `--bg` |
| :--- | :--- | :--- | :--- |
| `--bg` | `#070709` | Primary canvas | — |
| `--surface` | `#0E0F12` | Machined carbon surfaces | — |
| `--surface-2` | `#15171C` | Elevated interactive panels | — |
| `--border` | `rgba(244, 242, 238, 0.09)` | Hairline structural rules | — |
| `--border-strong` | `rgba(244, 242, 238, 0.18)` | Hover/focus architectural frames | — |
| `--ink` | `#F4F2EE` | Primary headings & ink | `18.5:1` (AAA) |
| `--ink-2` | `#A6A5A0` | Body copy & descriptions | `8.1:1` (AAA) |
| `--ink-3` | `#7A7974` | Metadata, dates, labels | `4.7:1` (AA) |
| `--accent` | `#C8FF2E` | Restrained Signal Lime CTA & active state | `16.4:1` w/ `#070709` ink |
| `--accent-warm` | `#E89B3C` | Hardware/DSP micro-signal accent | `8.9:1` (AAA) |

### Light Mode (Studio Paper)
| Token | Value | Usage | Contrast vs `--bg` |
| :--- | :--- | :--- | :--- |
| `--bg` | `#F4F3EE` | Warm editorial paper canvas | — |
| `--surface` | `#FFFFFF` | Crisp elevated sheets | — |
| `--surface-2` | `#EAE8E0` | Subtle controls & pills | — |
| `--ink` | `#0E0F12` | Primary ink | `17.6:1` (AAA) |
| `--ink-2` | `#44454B` | Body copy | `8.5:1` (AAA) |
| `--ink-3` | `#62636B` | Metadata & dates | `5.3:1` (AA) |
| `--accent` | `#121316` | High-contrast obsidian primary button | `16.9:1` w/ `#F4F3EE` ink |
| `--accent-warm` | `#B45309` | Hardware micro-accent | `4.9:1` (AA) |

## 3. Typography & Fluid Grid
- **Display:** `Syne` / `Space Grotesk` (`700–800`, `-0.035em` tracking, `text-wrap: balance`).
- **Body / UI:** `Plus Jakarta Sans` (`400–600`, `15px–17px`, line-height `1.65`).
- **Technical Mono:** `IBM Plex Mono` (`400–500`, `11px–13px`, tabular-nums).
- **Fluid Widescreen Container:** `width: min(94vw, 1680px)` (eliminates wasted 2-inch margins on `1440px` and `1920px` displays while preserving zero horizontal overflow on `360px` mobile).

## 4. 3D Scroll Choreography & Motion Budgets
- **Engine:** `Three.js` PBR procedural 5-layer Engineering Hardware/AI Core + `RoomEnvironment` + `GSAP 3.12 ScrollTrigger` + `Lenis` Smooth Scroll.
- **Scroll Chapters:**
  1. `0%–24%` (Hero): Dramatic rim-lit floating monolith with cursor inertia.
  2. `24%–56%` (Flagship Work): Gentle lateral shift & depth recess behind asymmetric cards.
  3. `56%–76%` (Hardware & Edge-AI Lab): Smooth 5-layer **Exploded View** (Sapphire Optical Dome, TinyML Silicon Die, Copper-Trace PCB, Aluminum Heat Sink, Gold Pin Bus).
  4. `76%–100%` (Credentials & Contact): Reassembled calm orbital state.
- **Mobile & Accessibility:** DPR capped at `1.5` on `<768px`, reduced dust particles, `>=44px` tap targets, and complete motion disable under `prefers-reduced-motion: reduce`.
