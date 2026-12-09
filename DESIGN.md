# DESIGN.md — Sakib Portfolio (3D Spatial Studio v5.1 — Refined Rigged 3D Avatar, Mobile Desk & Spine Parity, Universal ATS Resume)

## 1. Brand Identity, Positioning & Visual Philosophy
- **Direction:** **3D Animated Spatial Studio Portfolio (v5.1)** — a 100% clean-room original reconstruction inspired by the spatial cadence of `moncy.dev` (dual live WebGL canvases, minimal fixed navbar with double-roll hover links, fixed floating social rail & floating resume pill, corner-bracket dashed discipline cards, glowing vertical scroll career spine on both desktop and mobile, horizontal project track, and interactive 3D physics tech spheres), engineered cleanly from scratch using MIT/free `Three.js v0.170.0` + `Lenis` (no proprietary assets, no GSAP Club trial plugins).
- **Honest Positioning:** `Aspiring AI Engineer · Full-Stack Developer` (BAIUST CSE Level 3, Term 2 — Cumilla, BD). Zero fabricated claims, zero unbuilt AI concepts (`AetherSwap` removed), zero uncompleted `In Progress` certificates, and humanized non-AI-slop editorial copy.
- **Original Visual & 3D Media Assets (`static/img/brand/` & `static/video/`):**
  - `static/models/sakib_studio_3d.glb` (`1.42 MB`, Blender 5.3.0 `v4.1` sculpt): Anatomically refined articulated 3D character + tall ergonomic white studio chair (`ChairGroup`, visibly supporting Sakib from `#about` through `#whatido`) + glowing developer desk workstation (`NeckHead`, `EyePivotL/R`, `EyelidPivotL/R`, `BrowPivotL/R`, `TorsoPivot`, NURBS-curved tapered sleeves `UpperArmSleeveL/R`, `ForearmSleeveL/R` with seamless shoulder/elbow joints, sculpted 4-finger+thumb hands resting on keyboard, flush beveled `CrewCollar` + `InnerWhiteCollar`, velvety dark-charcoal hair `rgb(46,44,54)` lit by dedicated Three.js top-back `hairLight` rim light for crisp Dark Mode contrast, `DeskGroup`, `MonitorScreen`). Full 3-act mobile (`<1024px`) and 4-stage desktop scroll choreography so mobile visitors also see Sakib seated at his glowing desk inside `#whatido`.
  - `sakib-portrait.webp` (`57.2 KB`, `840×840`): Sakib's real dramatic dark-studio portrait featured cleanly inside `#about` (editorial author chip on desktop beside live 3D character, full studio frame on mobile) alongside a borderless Swiss spec strip.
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
  5. **100svh 3D Human-Face Avatar Hero Stage (`Canvas #1`)**: Clean-shaven rim-lit 3D bust, orbiting studio halo rings, dust embers, kinetic alternating slot-machine role switcher (`AI ENGINEER ⇄ FULL-STACK`), live `3D Avatar ⇄ Real Photo` pill toggle.
  6. **About Me (`#about`)**: Real studio portrait stage + humanized factual engineering introduction + seated 3D character visibly supported by ergonomic studio chair + quick stats + Universal ATS Resume & WhatsApp floating pills.
  7. **What I Do (`#whatido`)**: Dual corner-bracket dashed studio panels (`01 // FULL-STACK WEB — DEVELOP` & `02 // APPLIED AI, EDGE & 3D — ENGINEER`) paired with Sakib seated typing at the glowing PC desk across BOTH desktop and mobile (`.mobile-desk-stage-slot`).
  8. **My Career & Experience (`#career`)**: 3-column desktop + left-gutter (`11px`) mobile layout with glowing scroll-synced vertical terracotta-slate spine, animated orb, and verified LinkedIn credential card (`Certificate of Appreciation — Volunteer (CSE Spring Fest 2026)`, Treasury `#949028609`).
  9. **My Work (`#work`)**: Horizontal snap-scroll showcase across **9 verified real projects** (all external live + GitHub URLs audited `200 OK`) with category filter pills (`All (9)`, `Full-Stack`, `Embedded & Edge AI`, `3D & Video`), live inline video on Card #04, Slide-Over Case Study Sheet, and upvote API.
  10. **My Tech Stack (`#techstack`, `Canvas #2`) + Contact (`#contact`) + Universal ATS Resume (`/cv/`)**: Full-bleed borderless interactive 3D arena with 26 always-alive buoyant glossy white porcelain tech-logo spheres + Interactive Engineering Capabilities showcase + 3-column Contact footer (`POST /api/contact/` persisting to Neon PostgreSQL) + executive single-column A4 `/cv/` with top Education section, 6 verified projects with Live/Code links, `Copy ATS Plain Text`, and `Print / Save A4 PDF`.
  11. **12 Applied UX Psychology & Motion Choreography Pillars:** F/Z-Pattern visual hierarchy, Von Restorff Isolation (single terracotta focal CTA per section), Hick's Law simplicity, Fitts's Law `>=44px` hit targets, Gestalt Proximity / Anti-Box hairlines, Progressive Disclosure (Slide-Over Case Studies), Serial Position anchoring, Miller's Law chunking, Aesthetic-Usability token harmony, Jakob's Law conventions, Peak-End interactive highlights + verified proof, and smooth scroll-scrubbed + `IntersectionObserver` motion choreography with top spatial progress hairline.
