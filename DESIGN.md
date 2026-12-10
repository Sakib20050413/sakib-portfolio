# DESIGN.md — Sakib Portfolio (3D Spatial Studio v6.0 — Unified Knit Avatar, 12-Rule Warm Cream/Dark, Capturable Spheres & Stack Explainers)

## 1. Brand Identity, Positioning & Visual Philosophy
- **Direction:** **All-Rounder 3D Interactive Spatial Studio Portfolio (v6.0)** — engineered from scratch with `Three.js v0.170.0` + `Lenis` + **Blender 5.3.0** (`1.61 MB` watertight skinned GLB), adhering to the **12 Rules of Editorial Color Grading, Fluid Typography, and WCAG 2.2 AA Contrast**.
- **Global All-Rounder Positioning:** `Aspiring AI Engineer · Full-Stack Developer` (Cumilla / Dhaka, Bangladesh · UTC+6 · Remote-Ready). Deduplicated single-home information architecture across all sections (Education lives cleanly once in Career/CV; zero classroom-assignment jargon in public descriptions).
- **Original Visual & 3D Media Assets (`static/models/` & `static/img/brand/`):**
  - `static/models/sakib_studio_3d.glb` (`1.61 MB`, Blender 5.3.0 `v6.0`): Single continuous watertight quad-manifold knit sweater (`SKIN` + `SUBSURF` + packed `256×256` Knit Albedo & Normal PBR maps + `SakibArmature` world-aligned skinning -> zero shoulder/elbow seams), 20 beveled Bezier Pixar hair ribbons over a tapered barber scalp cap, 3-part sculpted anatomical ears, expressive `MouthPivot` + `EyePivotL/R` + `EyelidPivotL/R` + `BrowPivotL/R`, continuous seated legs + sneakers flush at `Z=0`, designer 5-star chrome swivel studio chair with armrests (`Z=0.835`), and precision keyboard alignment (`Y=-0.56`) with a strict **3-Pose Arm FSM** (Calm Idle Hero → Armrest Seated About → Exact On-Keycap Desk Typing) + dual procedural floor contact shadows (zero floating in Cream Day Mode!).
  - `sakib-portrait.webp` (`57.2 KB`, `840×840`): Prominently framed editorial studio portrait inside `#about` on **BOTH PC/Desktop AND Mobile**.
  - `sakib-mark.svg` / `sakib-mark-light.svg` + `sakib-og-card.webp` (`1280×640`) + `vault-3d-pipeline.mp4`.

## 2. Dual-Theme 60-30-10 Vibrant Token System (WCAG AA/AAA Verified)
| Token | Obsidian-Indigo (`dark`, default) | Warm Tactile Cream (`light`) | Usage |
| :--- | :--- | :--- | :--- |
| `--bg` | `#07080C` | `#F3ECE1` | Primary page canvas (zero stark white!) |
| `--bg-2` | `#0C0F16` | `#E9E0D2` | Secondary containers & sheets |
| `--surface` | `#11141C` | `#FAF5EC` | Warm Ivory / Elevated Carbon panels |
| `--ink` | `#F6F3ED` (`17.9:1`) | `#161412` (`14.9:1`) | Display headings & primary copy |
| `--ink-2` | `#C2C7D4` (`11.5:1`) | `#433E38` (`8.95:1`) | Editorial prose & descriptions |
| `--ink-3` | `#8E96A8` (`6.03:1`) | `#5C554D` (`6.17:1`) | Technical mono indices & metadata |
| `--accent` | `#F06035` / `#CE4019` | `#BA3E1A` (`5.10:1`) | Vibrant terracotta/vermilion focal CTAs |
| `--accent-2` | `#64B5F6` (`9.20:1`) | `#27517A` (`7.05:1`) | Luminous cobalt-cyan / deep cobalt |

## 3. Typography & 10-Section Spatial Flow
- **Display & Headings:** `Space Grotesk` (`600–700`, crisp futuristic-editorial proportions on desktop & mobile).
- **UI & Body:** `Plus Jakarta Sans` (`400–700`, fluid `clamp()` reading scale).
- **Technical Monospace:** `JetBrains Mono` (`400–600`, tabular numerals, `>=11px` floor).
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
