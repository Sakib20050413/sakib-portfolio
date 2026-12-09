<div align="center">

<img src="static/img/brand/sakib-mark.svg" alt="sakib.dev brand monogram" width="68" height="68" />

# Md. Najmus Sakib Rahatul — 3D Interactive Engineering Portfolio

**Aspiring AI Engineer · Full-Stack Developer · Embedded & Edge-AI Builder**  
*B.Sc. in Computer Science & Engineering (Level 3, Term 2) — BAIUST, Cumilla, Bangladesh*

[![Live Portfolio](https://img.shields.io/badge/Live_Portfolio-sakib--portfolio--green.vercel.app-E55C34?style=for-the-badge&logo=vercel&logoColor=white)](https://sakib-portfolio-green.vercel.app/)
[![Universal ATS Resume](https://img.shields.io/badge/Universal_ATS_Resume-/cv/-1E3A8A?style=for-the-badge&logo=readthedocs&logoColor=white)](https://sakib-portfolio-green.vercel.app/cv/)
[![Copyright](https://img.shields.io/badge/Copyright-All_Rights_Reserved-111214?style=for-the-badge)](./LICENSE)

![Django 5.1](https://img.shields.io/badge/Django-5.1-092E20?style=flat-square&logo=django&logoColor=white)
![Three.js v0.170](https://img.shields.io/badge/Three.js-v0.170_WebGL-000000?style=flat-square&logo=threedotjs&logoColor=white)
![Blender 5.3](https://img.shields.io/badge/Blender_5.3-Custom_Rigged_GLB-F5792A?style=flat-square&logo=blender&logoColor=white)
![Neon PostgreSQL](https://img.shields.io/badge/Neon-Serverless_PostgreSQL-00E599?style=flat-square&logo=postgresql&logoColor=111214)
![Vercel](https://img.shields.io/badge/Deployed_on-Vercel_Edge-111214?style=flat-square&logo=vercel&logoColor=white)
![Anti-Slop Score](https://img.shields.io/badge/Quality_Audit-100%2F100_Zero_Slop-16A34A?style=flat-square)

</div>

---

## About This Portfolio & Author

This repository contains the complete production source code, custom 3D Blender assets, full-stack Django 5 backend, Neon PostgreSQL data architecture, and academic PHP/MySQLi companion module powering **[sakib-portfolio-green.vercel.app](https://sakib-portfolio-green.vercel.app/)** — the personal engineering portfolio of **Md. Najmus Sakib Rahatul** (`Student ID: CSE-1119003`, 19th Batch, Dept. of CSE, Bangladesh Army International University of Science and Technology).

The platform serves two verified purposes:
1. **Professional Engineering Showcase:** Presenting real shipped full-stack web applications (`Next.js 16`, `Django 5`, `FastAPI`, `PostgreSQL`), embedded signal-processing hardware (`ESP32-S3`, `512-pt FFT`, `AS3935 RF`), automated 2D/3D video pipelines (`Blender 5.3`, `Skia`, `NVENC`), verified LinkedIn credentials, and an executive Universal ATS Resume (`/cv/`) for internships, remote engineering roles, and research collaborations.
2. **Academic Capstone Submission (`BAIUST CSE 323 / CSE 324` — Web Technologies):** Demonstrating production full-stack MVT architecture, relational database modeling, custom REST APIs, security hardening, WCAG 2.2 AA responsive UI/UX engineering, and procedural PHP 8 + MySQLi CRUD integration in a single unified codebase.

> **Personal Portfolio Notice:** This repository is public strictly for academic review, technical inspection, and recruiter verification. All original design, personal photography, 3D avatar assets, copy, and source code remain **All Rights Reserved** under [`LICENSE`](./LICENSE).

---

## Live Visual Showcase (`v5.1`)

<table>
  <tr>
    <td align="center" width="50%">
      <img src="docs/showcase/desktop-hero-dark.webp" alt="Desktop Dark Hero with Rim-Lit 3D Sakib Avatar" width="100%" />
      <br /><sub><b>1. 3D Avatar Hero Stage (Obsidian Dark)</b> — Custom Blender 5.3 GLB with real-time 3D eye-tracking, blinking & studio rim lighting</sub>
    </td>
    <td align="center" width="50%">
      <img src="docs/showcase/desktop-about-chair.webp" alt="Seated 3D Character in Ergonomic Chair beside Editorial About" width="100%" />
      <br /><sub><b>2. About Me + Seated 3D Studio Stage</b> — Ergonomic studio chair reveal, real portrait chip & concise engineering bio</sub>
    </td>
  </tr>
  <tr>
    <td align="center" width="50%">
      <img src="docs/showcase/desktop-desk-dark.webp" alt="What I Do Seated Glowing PC Desk Dark Mode" width="100%" />
      <br /><sub><b>3. What I Do (Seated Glowing Desk — Dark)</b> — Scroll-choreographed transition into live typing at a flickering monitor</sub>
    </td>
    <td align="center" width="50%">
      <img src="docs/showcase/desktop-desk-day.webp" alt="What I Do Seated Glowing PC Desk Warm Paper Day Mode" width="100%" />
      <br /><sub><b>4. Warm Paper Day Mode (`#F4F2EC`)</b> — Full dual-theme lighting & contrast parity across 3D scene and editorial typography</sub>
    </td>
  </tr>
</table>

<table>
  <tr>
    <td align="center" width="30%">
      <img src="docs/showcase/mobile-3d-desk.webp" alt="Mobile 390x844 Seated 3D Desk Continuity" width="100%" />
      <br /><sub><b>5. Mobile (`390×844`) 3D Desk Parity</b> — 3-Act mobile choreography keeps the seated workstation alive on phones</sub>
    </td>
    <td align="center" width="30%">
      <img src="docs/showcase/mobile-career-spine.webp" alt="Mobile Glowing Vertical Career Timeline Spine" width="100%" />
      <br /><sub><b>6. Mobile Career Timeline Spine</b> — Scroll-synced glowing terracotta spine, orb & verified LinkedIn badge</sub>
    </td>
    <td align="center" width="40%">
      <img src="docs/showcase/universal-ats-cv.webp" alt="Executive Single-Column A4 Universal ATS Resume" width="100%" />
      <br /><sub><b>7. Universal ATS Resume (`/cv/`)</b> — Recruiter-ready A4 layout with one-click ATS plain-text copy & PDF print</sub>
    </td>
  </tr>
</table>

---

## Complete Website Feature Breakdown

Every element on **[sakib-portfolio-green.vercel.app](https://sakib-portfolio-green.vercel.app/)** is built from scratch with zero template bloat and zero fabricated metrics.

### 1. Spatial 3D Storytelling (`Dual WebGL Canvases` — Three.js v0.170 + Blender 5.3)
- **Canvas #1 — Rigged 3D Character & Seated Developer Workstation (`static/models/sakib_studio_3d.glb`):**
  - Sculpted and articulated directly in **Blender 5.3.0** (`1.42 MB` GLB) with dedicated animation pivots: `NeckHead`, `EyePivotL/R`, `EyelidPivotL/R`, `BrowPivotL/R`, `TorsoPivot`, NURBS-curved sleeves (`UpperArmSleeveL/R`, `ForearmSleeveL/R`), sculpted 4-finger+thumb typing hands, flush beveled crewneck collar, velvety dark-charcoal hair, ergonomic studio chair (`ChairGroup`), and glowing desktop workstation (`DeskGroup`, `MonitorScreen`).
  - **Studio PBR Lighting:** `RoomEnvironment` IBL, intro light ramp-up, dedicated top-back `hairLight` rim light for crisp dark-mode separation, and flickering monitor bounce light illuminating the character's face while typing.
  - **Live Micro-Interactions:** Cursor-following 3D eyeballs, natural periodic blinking, hover eyebrow lift, alternating keyboard typing motion, and an interactive **`3D Avatar ⇄ Real Photo`** toggle.
  - **4-Stage Desktop & 3-Act Mobile Scroll Choreography:** Smoothly interpolates camera angle, rig position, chair reveal, and glowing workstation transition across `Hero → About Me → What I Do → Clean Exit before Career` on **both desktop and mobile viewports**.
- **Canvas #2 — Interactive 3D TechStack Physics Arena (`#techstack`):**
  - Full-bleed borderless WebGL arena floating **26 buoyant glossy porcelain tech-logo spheres** over bold centered typography.
  - Supports real-time mouse scatter, click shockwave impulses, and touch interaction, plus a manual motion pause toggle inside the `⌘K` Command Palette (engineered to stay responsive even on OS environments with `MinAnimate=0`).

### 2. Full 10-Section Editorial Experience & Navigation
| # | Section / Feature | What It Contains |
| :---: | :--- | :--- |
| **00** | **Preloader, Cursor & Navigation** | Auto-dismissing cinema preloader curtain, desktop spring magnetic cursor, fixed frosted navbar with double-roll hover links (`ABOUT`, `WORK`, `CONTACT`), one-click copyable email, `⌘K` keyboard Command Palette, Dark/Day Theme Toggle, floating left social rail, and bottom-right `RESUME ↗` pill. |
| **01** | **Hero Stage** | Full-viewport `100svh` 3D avatar showcase, kinetic alternating role title (`AI ENGINEER ⇄ FULL-STACK`), live Dhaka (`UTC+6`) clock, and direct `Explore My Work` / `Contact Me` actions. |
| **02** | **About Me (`#about`)** | Humanized factual engineering background (BAIUST CSE, Feb 2024 – Feb 2028), studio portrait chip, 3D seated character in studio chair, concise 3-item engineering strip (`Education`, `9 Real Projects`, `Focus Track`), and ATS Resume / WhatsApp links. |
| **03** | **What I Do (`#whatido`)** | Dual corner-bracket discipline cards (`01 // FULL-STACK WEB — DEVELOP` & `02 // APPLIED AI, EDGE & 3D — ENGINEER`) paired with the live seated workstation scene on desktop and mobile. |
| **04** | **Career & Credentials (`#career`)** | Scroll-synced glowing vertical terracotta-slate spine (Desktop & Mobile) featuring 5 verified roles & education milestones alongside the verified LinkedIn credential (**Certificate of Appreciation — Volunteer, CSE Spring Fest 2026**, LinkedIn Treasury `#949028609`). |
| **05** | **My Work (`#work`)** | Horizontal snap-scroll showcase of **9 real projects** with instant category filters (`All`, `Full-Stack`, `Embedded & Edge AI`, `3D & Video`), live inline `h264_nvenc` showreel playback on Project #04, Slide-Over Engineering Case Study Drawer (Problem, Role, Architecture, Key Decisions), and PostgreSQL-persisted Upvote API. |
| **06** | **Tech Stack & Capability Index (`#techstack`)** | 26-sphere WebGL physics stage paired with an interactive 6-domain Capability Ledger featuring domain filter tabs, live search input, and honest evidence tags (`Proficient`, `Used in projects`, `Learning` — zero fake percentage bars). |
| **07** | **Contact & Social Hub (`#contact`)** | Validated contact form (`POST /api/contact/`) saving messages permanently to Neon PostgreSQL with honeypot bot absorption, 30-second rate limiting (`HTTP 429`), and optional SMTP Gmail notifications, paired with all verified social & coding links. |
| **08** | **Universal ATS Resume (`/cv/`)** | Dedicated single-column A4 executive resume engineered for ATS parsers (LinkedIn, Bdjobs, Internshala, Upwork, international startups) with top Education block, 6 verified projects with Live/Code links, `Copy ATS Plain Text`, and `@media print` A4 PDF export. |
| **09** | **Public JSON API & Legal Pages** | Structured portfolio feed at `/api/profile.json`, plus standalone `/privacy/` and `/terms/` compliance pages. |
| **10** | **Hidden CMS & Academic PHP Module** | Environment-gated Django 5 Admin CMS for managing projects, skills, timeline entries, certificates, and contact messages (default `/admin/` returns `404`), plus a standalone procedural **PHP 8 + MySQLi CRUD** module in [`php_crud_module/`](./php_crud_module/). |

---

## Verified Featured Projects (All 9 Shipped & Active Builds)

| # | Project | Domain | Status | Core Technologies | Links |
| :-: | :--- | :--- | :---: | :--- | :--- |
| **01** | **Aloron Shop** — Full-Stack E-Commerce Platform | Full-Stack Web | Completed | Next.js 16, TypeScript, Prisma ORM, Supabase PostgreSQL, NextAuth v5, Tailwind CSS | [Live](https://aloron-shop.vercel.app/) · [Code](https://github.com/Sakib20050413/aloron-shop) |
| **02** | **CodeQuest BD** — Interactive Coding & 2D/3D Game LMS | Full-Stack Web | Completed | Django 5, Python, Three.js, HTML5 Canvas, Tailwind CSS, Piston API | [Live](https://codequest-bd.vercel.app/) · [Code](https://github.com/Sakib20050413/codequest-bd) |
| **03** | **BAIUST Campus Lost & Found** | Full-Stack Web | Completed | Python, Django 5, PostgreSQL, Supabase, WhiteNoise, 4-Factor Match Engine | [Live](https://baiust-campus-lost-and-found.vercel.app/) · [Code](https://github.com/Sakib20050413/baiust-campus-lost-and-found) |
| **04** | **Automated AI Video & 3D Motion Pipeline** | 3D & Video Automation | Completed | Python, Blender 5.3 `bpy`, Skia 2D, FFmpeg `h264_nvenc`, `faster-whisper`, Node.js | [Channel](https://www.youtube.com/@VaultAndSignal) · [GitHub](https://github.com/Sakib20050413) |
| **05** | **StormNet-Nano** — IoT Rural Lightning Early Warning Box | Embedded & Edge AI | Research | ESP32-S3 N16R8, AS3935 RF, BMP280, BH1750, SIM800L GSM, MAX98357A, `esp-dl`, KiCad | [Code](https://github.com/Sakib20050413/IoT-Rural-Lightning-Early-Warning-System) |
| **06** | **Bio-Acoustic Mosquito Vector Trap (WingBeat-TinyNet)** | Embedded & Edge AI | Research | ESP32-S3, C++, INMP441 I2S DMA, 512-Pt Radix-2 FFT, 395nm UV, LM393 IR, TinyML | [Code](https://github.com/Sakib20050413/Bio-Acoustic-Mosquito-AI-Trap) |
| **07** | **SmartSpend** — Personal Expense & Budget Analytics | Full-Stack Web | Completed | Python, Django, Chart.js, SQLite, Bootstrap 5 | [Live](https://smartspendcore.vercel.app/) · [Code](https://github.com/Sakib20050413/smartspend_core) |
| **08** | **CoWork API** — Multi-Tenant Booking Engine | Backend API | Completed | Python 3.11, FastAPI, SQLAlchemy, PostgreSQL, Docker, JWT, Pytest | [Code](https://github.com/Sakib20050413/ICT_Fest_Hackathon_Preliminary) |
| **09** | **Library Management System** | Full-Stack Web | Completed | Python, Django, Relational DB, HTML5, CSS3, JavaScript | [Code](https://github.com/Sakib20050413/Library-Management-System) |

---

## System Architecture & Technology Stack

```mermaid
flowchart LR
    U["Visitor Browser\nDesktop & Mobile\nDark / Warm Paper"] -->|"HTTPS / TLS"| V["Vercel Edge Network\nServerless Python WSGI"]
    V -->|"Static Assets (Immutable Cache)"| W["WhiteNoise CDN\nGLB 3D · WebP · MP4 · CSS/JS"]
    V -->|"Dynamic MVT & REST APIs"| D["Django 5.1 Application\nportfolio_project / core"]
    D -->|"Pooled SSL Connection"| N[("Neon Serverless\nPostgreSQL")]
    D -->|"Media Storage"| C["Cloudinary CDN"]
    U -->|"Client-Side WebGL"| T["Three.js v0.170 + Lenis\nCanvas #1 Rigged GLB\nCanvas #2 26 Tech Spheres"]
```

| Layer | Technologies Used |
| :--- | :--- |
| **3D Graphics & Motion** | Three.js `v0.170.0` (ES Modules, `GLTFLoader`, `RoomEnvironment`), Blender `5.3.0` (`sakib_studio_3d.glb`), Lenis `1.1.18` smooth scroll, native `IntersectionObserver` choreography |
| **Design System & UI** | Custom CSS Token Architecture (Obsidian `#050506` & Warm Paper `#F4F2EC`, Terracotta `#E55C34`, Slate `#7FA6CC`), `Syne`, `Geist` / `Plus Jakarta Sans`, `IBM Plex Mono`, WCAG 2.2 AA contrast |
| **Backend & APIs** | Python `3.12`, Django `5.1.15` (MVT + ORM + Custom Management Commands), REST JSON Endpoints (`/api/profile.json`, `/api/contact/`, `/api/projects/<pk>/upvote/`) |
| **Database & Cloud Delivery** | Neon Serverless PostgreSQL (`psycopg` pooled SSL), Cloudinary Media CDN, WhiteNoise static compression, Vercel Edge Serverless Deployment |
| **Security & Hardening** | Environment-gated hidden admin slug (`/admin/` → `404`), `django-axes` brute-force lockout, CSRF protection, honeypot spam filter, 30-second rate limiting (`HTTP 429`) |
| **Academic Companion Module** | Procedural **PHP 8 + MySQLi** prepared-statement CRUD dashboard ([`php_crud_module/`](./php_crud_module/)) fulfilling BAIUST CSE 323/324 lab specifications |

---

## Repository Map

```text
sakib-portfolio/
├── portfolio_project/          # Django 5 project settings, WSGI entrypoint & URL routing
├── core/                       # Models, views, REST APIs, hidden Admin CMS & automated test suite
│   ├── management/commands/    # Canonical verified portfolio data seeder
│   ├── migrations/             # Relational PostgreSQL schema migrations
│   └── tests.py                # Automated test suite (9 core security, API & route tests)
├── templates/                  # Server-rendered HTML5 views (index, universal ATS cv, privacy, terms)
├── static/
│   ├── models/                 # Custom Blender 5.3 sculpted & rigged 3D GLB workstation
│   ├── js/                     # Three.js dual-canvas WebGL engine & scroll choreography
│   ├── css/                    # Dual-theme Obsidian / Warm Paper design system & mobile parity rules
│   ├── img/                    # Personal studio portrait, brand marks, OG card & project thumbnails
│   └── video/                  # Hardware-encoded h264_nvenc inline project showreel
├── php_crud_module/            # Standalone procedural PHP 8 + MySQLi CRUD academic module
├── docs/showcase/              # Verified live production screenshots (Desktop, Mobile & ATS Resume)
├── DESIGN.md                   # Visual token system, typography & 12 UX engineering pillars
├── CONTENT.md                  # Canonical verified content specification
├── SECURITY.md                 # Security posture & responsible disclosure policy
└── LICENSE                     # All Rights Reserved — Personal Portfolio & Academic Showcase License
```

---

## Academic Context (`BAIUST CSE 323 / CSE 324`) & Quality Verification

- **Course:** Web Technologies Theory (`CSE 323`) & Sessional (`CSE 324`)
- **Institution:** Dept. of Computer Science & Engineering, Bangladesh Army International University of Science and Technology (BAIUST), Cumilla
- **Student:** Md. Najmus Sakib Rahatul (`ID: 1119003`, 19th Batch, Level 3 Term 2)
- **Verified Quality Gates (`v5.1`):**
  - **Automated Unit & API Tests:** `9 / 9` passing (`core/tests.py` — homepage rendering, `/admin/` `404` enforcement, private admin login route, `/cv/`, `/api/profile.json`, contact validation & honeypot rejection, upvote API, `/privacy/` & `/terms/`).
  - **Anti-Slop & Accessibility Audit:** `100 / 100` PASS (`0` findings across `133` scanned files, semantic `<main>` landmark, WCAG 2.2 AA contrast in both Dark and Warm Paper modes).
  - **Live Cross-Viewport Browser QA:** Verified via Playwright on live Vercel production across Desktop (`1440×900` Dark & Day) and Mobile (`390×844` 3D Desk + Career Spine) with `0` console errors, `0` broken images, and `0px` horizontal overflow.

---

## Copyright & Intellectual Property

**Copyright © 2026 Md. Najmus Sakib Rahatul. All Rights Reserved.**

This repository is publicly viewable for academic grading, portfolio review, and technical inspection only. While GitHub permits public viewing and forking under GitHub's Terms of Service, **no permission is granted to copy, rebrand, redistribute, or deploy this portfolio, its custom 3D Blender assets, personal photography, or content as your own work** without prior written authorization. Full terms are detailed in [`LICENSE`](./LICENSE).

---

## Connect

- **Live Website:** [sakib-portfolio-green.vercel.app](https://sakib-portfolio-green.vercel.app/)
- **Universal ATS Resume:** [sakib-portfolio-green.vercel.app/cv/](https://sakib-portfolio-green.vercel.app/cv/)
- **Email:** [md.najmus.sakib.rahatul.2005@gmail.com](mailto:md.najmus.sakib.rahatul.2005@gmail.com)
- **LinkedIn:** [linkedin.com/in/md-najmus-sakib-rahatul-559a85285](https://www.linkedin.com/in/md-najmus-sakib-rahatul-559a85285/)
- **GitHub:** [github.com/Sakib20050413](https://github.com/Sakib20050413)
- **YouTube:** [youtube.com/@VaultAndSignal](https://www.youtube.com/@VaultAndSignal)
- **X (Twitter):** [x.com/Rahatul2005](https://x.com/Rahatul2005)
- **LeetCode:** [leetcode.com/u/Sakib20050413](https://leetcode.com/u/Sakib20050413/)
