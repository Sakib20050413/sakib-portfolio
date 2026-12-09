# DESIGN.md — Sakib Portfolio (3D Spatial Studio v4.0 — Clean-Room Moncy Architecture)

## 1. Brand Identity, Positioning & Visual Philosophy
- **Direction:** **3D Animated Spatial Studio Portfolio (v4.0)** — a 100% clean-room original reconstruction inspired by the spatial cadence of `moncy.dev` (dual live WebGL canvases, minimal fixed navbar with double-roll hover links, fixed floating social rail & floating resume pill, corner-bracket dashed discipline cards, glowing vertical scroll career spine, horizontal project track, and interactive 3D physics tech spheres), engineered cleanly from scratch using MIT/free `Three.js v0.170.0` + `Lenis` (no proprietary assets, no GSAP Club trial plugins).
- **Honest Positioning:** `Aspiring AI Engineer · Full-Stack Developer` (BAIUST CSE Level 3, Term 2 — Cumilla, BD). Zero fabricated claims, zero unbuilt AI concepts (`AetherSwap` removed), zero uncompleted `In Progress` certificates.
- **Original Visual & 3D Media Assets (`static/img/brand/` & `static/video/`):**
  - `sakib-3d-avatar.webp` (`40.4 KB`, `900×900`) + `sakib-3d-depth.webp` (`8.5 KB`, `900×900`): Original Pixar/Spline-grade 3D bust modeled after Sakib's real likeness & slate-blue blazer, rendered in real-time via a custom GLSL depth-map parallax & cursor-tracking terracotta/slate rim-light shader inside **WebGL Canvas #1 (`#heroAvatarCanvas`)**.
  - `sakib-portrait.webp` (`57.2 KB`, `840×840`): Sakib's real dramatic dark-studio portrait from his Google profile (`md.najmus.sakib.rahatul.2005@gmail.com`), switchable live on the Hero stage (`3D Avatar ⇄ Real Photo` with smooth volumetric dome parallax) and framed prominently inside `#about`.
  - `sakib-mark.svg` / `sakib-mark-light.svg`: Geometric `S // N` monogram logo mark + `sakib-og-card.webp` OpenGraph card.
  - `vault-3d-pipeline.mp4`: Real rendered hardware-encoded `h264_nvenc` cinema montage playing live inside Project #04 (`Automated AI Video & 3D Motion Pipeline`).
- **Zero-AI-Slop Guarantees:** Zero `#6366f1` purple neon slop, zero fake proficiency `%` meters, zero broken images, zero unverified claims, and full light/dark parity.

## 2. Dual-Theme Token System (Harmonized to Sakib's Slate Blazer Portrait)
| Token | Obsidian Studio (`dark`, default) | Warm Paper (`light`) | Usage |
| :--- | :--- | :--- | :--- |
| `--bg` | `#050506` | `#F4F2EC` | Primary page canvas |
| `--bg-2` | `#0C0D10` | `#EAE7DF` | Secondary containers & sheets |
| `--surface` | `#121419` | `#FFFFFF` | Cards & interactive panels |
| `--ink` | `#F4F2EE` | `#111214` | Display headings & primary copy |
| `--ink-2` | `#A6AAB3` | `#4B4E56` | Editorial prose & descriptions |
| `--ink-3` | `#6E737E` | `#747780` | Technical mono indices & metadata |
| `--accent` | `#E55C34` | `#C84B28` | Terracotta ember rim & primary CTAs |
| `--accent-2` | `#7FA6CC` | `#3A5E82` | Slate steel harmonized to blazer |

## 3. Typography & 10-Section Spatial Flow
- **Display & Headings:** `Syne` (`700–800`, crisp architectural tracking).
- **UI & Body:** `Geist` / `Plus Jakarta Sans` (`400–600`).
- **Technical Monospace:** `IBM Plex Mono` (`400–500`, tabular numerals).
- **Spatial Architecture:**
  1. Cinema Preloader Curtain (`#preloader`, auto-dismisses smoothly).
  2. Spring Magnetic Studio Cursor (`#studioCursor`, desktop fine-pointer only).
  3. Minimal Frosted Fixed Header (Brand mark, copyable `md.najmus.sakib.rahatul.2005@gmail.com`, double-roll `ABOUT / WORK / CONTACT`, `⌘K`, Theme Toggle).
  4. Fixed Floating Left Social Rail + Floating Bottom-Right `RESUME ↗` Pill (with guaranteed `88px` desktop gutter across every `.shell` so zero content overlaps).
  5. **100svh 3D Human-Face Avatar Hero Stage (`Canvas #1`)**: Orbiting studio halo rings, dust embers, kinetic alternating slot-machine role switcher (`AI ENGINEER ⇄ FULL-STACK`), live `3D Avatar ⇄ Real Photo` pill toggle.
  6. **About Me (`#about`)**: Real studio portrait stage + factual engineering introduction + quick stats + ATS Resume & WhatsApp floating pills.
  7. **What I Do (`#whatido`)**: Dual corner-bracket dashed studio panels (`01 // FULL-STACK WEB — DEVELOP` & `02 // APPLIED AI, EDGE & 3D — ENGINEER`).
  8. **My Career & Experience (`#career`)**: 3-column layout with glowing scroll-synced vertical spine + verified LinkedIn credential card (`Certificate of Appreciation — Volunteer (CSE Spring Fest 2026)`, Treasury `#949028609`).
  9. **My Work (`#work`)**: Horizontal snap-scroll showcase across **9 verified real projects** with category filter pills (`All (9)`, `Full-Stack`, `Embedded & Edge AI`, `3D & Video`), live inline video on Card #04, Slide-Over Case Study Sheet, and upvote API.
  10. **My Tech Stack (`#techstack`, `Canvas #2`) + Contact (`#contact`)**: Interactive 3D physics arena with 18 colliding metallic/ceramic tech spheres + searchable 6-category evidence ledger + 3-column Contact footer with AJAX form, honeypot, and rate limiting.
