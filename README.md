<div align="center">

<img src="static/img/brand/sakib-mark.svg" alt="sakib.dev monogram" width="68" height="68" />

# Md. Najmus Sakib Rahatul — Portfolio

**Aspiring AI Engineer · Full-Stack Developer · Embedded & Edge-AI Builder**  
*B.Sc. in Computer Science & Engineering (Level 3, Term 2) — BAIUST, Cumilla, Bangladesh*

[![Live Site](https://img.shields.io/badge/Live_Site-sakib--portfolio--green.vercel.app-CE4019?style=for-the-badge&logo=vercel&logoColor=white)](https://sakib-portfolio-green.vercel.app/)
[![Resume / CV](https://img.shields.io/badge/Resume-CV-27517A?style=for-the-badge&logo=readthedocs&logoColor=white)](https://sakib-portfolio-green.vercel.app/cv/)
[![License](https://img.shields.io/badge/License-All_Rights_Reserved-11141C?style=for-the-badge)](./LICENSE)

![Django 5.1](https://img.shields.io/badge/Django-5.1-092E20?style=flat-square&logo=django&logoColor=white)
![Three.js v0.170](https://img.shields.io/badge/Three.js-v0.170-000000?style=flat-square&logo=threedotjs&logoColor=white)
![Blender 5.3](https://img.shields.io/badge/Blender_5.3-Rigged_GLB-F5792A?style=flat-square&logo=blender&logoColor=white)
![Neon PostgreSQL](https://img.shields.io/badge/Neon-PostgreSQL-00E599?style=flat-square&logo=postgresql&logoColor=111214)
![Vercel](https://img.shields.io/badge/Vercel-Edge-11141C?style=flat-square&logo=vercel&logoColor=white)

</div>

---

## Overview

This repository holds the source code, custom Blender 3D assets, Django 5 backend, Neon PostgreSQL models, and PHP/MySQLi companion module behind **[sakib-portfolio-green.vercel.app](https://sakib-portfolio-green.vercel.app/)**.

I built it to serve two goals:
1. **Personal Engineering Portfolio:** Bringing together my shipped web applications (`Next.js 16`, `Django 5`, `FastAPI`, `PostgreSQL`), ESP32-S3 embedded signal-processing hardware (`512-pt FFT`, `AS3935 RF`), automated 2D/3D video pipelines (`Blender 5.3`, `Skia`, `NVENC`), LinkedIn credentials, and printable A4 resume (`/cv/`).
2. **University Coursework (`BAIUST CSE 323 / CSE 324` — Web Technologies):** Demonstrating a deployed Django 5 MVT application with PostgreSQL, JSON endpoints, security headers, responsive dark/light UI, and a procedural PHP 8 + MySQLi CRUD module in one codebase.

> **Copyright Notice:** This repository is public for academic review, code inspection, and recruiter verification. All original code, personal photos, 3D assets, and written content remain **All Rights Reserved** under [`LICENSE`](./LICENSE).

---

## Screenshots

<table>
  <tr>
    <td align="center" width="50%">
      <img src="docs/showcase/desktop-hero-dark.webp" alt="Desktop dark hero with 3D avatar" width="100%" />
      <br /><sub><b>1. Hero Stage (Obsidian Dark)</b> — Custom Blender 5.3 GLB with eye-tracking, blinking &amp; studio rim lights</sub>
    </td>
    <td align="center" width="50%">
      <img src="docs/showcase/desktop-about-chair.webp" alt="About section with seated 3D character and portrait" width="100%" />
      <br /><sub><b>2. About Me</b> — Seated 3D character in swivel chair beside personal studio portrait and bio</sub>
    </td>
  </tr>
  <tr>
    <td align="center" width="50%">
      <img src="docs/showcase/desktop-desk-dark.webp" alt="What I Do seated workstation in dark mode" width="100%" />
      <br /><sub><b>3. What I Do (Dark Mode)</b> — Scroll transition into desk workstation with monitor bounce light</sub>
    </td>
    <td align="center" width="50%">
      <img src="docs/showcase/desktop-desk-day.webp" alt="What I Do seated workstation in warm cream mode" width="100%" />
      <br /><sub><b>4. Warm Cream Day Mode</b> — Matched lighting, ground contact shadows &amp; high-contrast typography</sub>
    </td>
  </tr>
</table>

<table>
  <tr>
    <td align="center" width="30%">
      <img src="docs/showcase/mobile-3d-desk.webp" alt="Mobile 390x844 seated 3D workstation" width="100%" />
      <br /><sub><b>5. Mobile 3D Desk (`390×844`)</b> — Seated workstation stays visible across mobile breakpoints</sub>
    </td>
    <td align="center" width="30%">
      <img src="docs/showcase/mobile-career-spine.webp" alt="Mobile career timeline spine" width="100%" />
      <br /><sub><b>6. Career Timeline</b> — Scroll-synced vertical spine across desktop and mobile</sub>
    </td>
    <td align="center" width="40%">
      <img src="docs/showcase/universal-ats-cv.webp" alt="Single-column A4 resume page" width="100%" />
      <br /><sub><b>7. Printable Resume (`/cv/`)</b> — Clean A4 layout with plain-text copy &amp; print-to-PDF CSS</sub>
    </td>
  </tr>
</table>

---

## What's Inside

### Interactive 3D Scenes (Three.js v0.170 + Blender 5.3)
- **Character & Workstation (`static/models/avatar_scene.glb`):** Modeled and rigged in Blender 5.3 with separate pivots for head tracking, eye gaze, blinking, brows, mouth expressions, arms, hands, swivel chair, and workstation monitor. A 3-pose state machine moves smoothly from calm hero idle to seated armrests in About and on-keycap typing in What I Do, with baked floor contact shadows and offscreen WebGL pause.
- **Tech Stack Spheres (`#techstack`):** Interactive Three.js sphere canvas where hovering slows and turns a sphere toward the camera with a short summary, and clicking locks it to filter the matching tool in the index below.

### Pages & Functionality
- **Single-Page Portfolio (`/`):** Hero with live Dhaka (`UTC+6`) clock, About with studio portrait, What I Do discipline cards, scroll-synced Experience & Education timeline, LinkedIn Certification spotlight, horizontal filterable Projects carousel with slide-over detail drawer & inline video preview, searchable 6-domain Tech Stack index, keyboard-navigable `⌘K` Command Palette, Dark/Warm Cream theme toggle, and AJAX Contact form (`POST /api/contact/`).
- **Resume (`/cv/`):** Single-column A4 resume with `Copy Plain Text` export and `@media print` styling.
- **APIs & Metadata:** Public `/api/profile.json` feed, session-deduped `/api/projects/<pk>/upvote/`, `/robots.txt`, `/sitemap.xml`, custom `404` page, `/privacy/`, and `/terms/`.
- **Admin CMS & PHP Module:** Environment-gated Django Admin (default `/admin/` returns `404`) plus a standalone procedural **PHP 8 + MySQLi** CRUD dashboard in [`php_crud_module/`](./php_crud_module/).

---

## Featured Projects

| # | Project | Category | Status | Core Stack | Links |
| :-: | :--- | :--- | :---: | :--- | :--- |
| **01** | **BakiBoi (বাকিবই)** — AI & HMAC-SHA256 SME Ledger *(GDG DevFest 2026 Team Lead)* | Web | Completed | Next.js 16, TypeScript, Gemini 2.5 Flash, Supabase PostgreSQL, HMAC-SHA256, AES-256-GCM, Tailwind v4 | [Live](https://bakiboi.vercel.app/) · [Code](https://github.com/Sakib20050413/bakiboi) |
| **02** | **Aloron Shop** — Full-Stack E-Commerce Platform | Web | Completed | Next.js 16, TypeScript, Prisma, Supabase PostgreSQL, NextAuth v5, Tailwind CSS | [Live](https://aloron-shop.vercel.app/) · [Code](https://github.com/Sakib20050413/aloron-shop) |
| **03** | **CodeQuest BD** — Interactive Coding & 2D/3D Game LMS | Web | Completed | Django 5, Python, Three.js, HTML5 Canvas, Tailwind CSS, Piston API | [Live](https://codequest-bd.vercel.app/) · [Code](https://github.com/Sakib20050413/codequest-bd) |
| **04** | **BAIUST Campus Lost & Found** | Web | Completed | Python, Django 5, PostgreSQL, Supabase, WhiteNoise | [Live](https://baiust-campus-lost-and-found.vercel.app/) · [Code](https://github.com/Sakib20050413/baiust-campus-lost-and-found) |
| **05** | **Automated AI Video & 3D Motion Pipeline** | 3D & Video | Completed | Python, Blender 5.3 `bpy`, Skia 2D, FFmpeg `h264_nvenc`, `faster-whisper`, Node.js | [Channel](https://www.youtube.com/@VaultAndSignal) · [GitHub](https://github.com/Sakib20050413) |
| **06** | **StormNet-Nano** — IoT Rural Lightning Early Warning Box | Embedded | Research | ESP32-S3 N16R8, AS3935 RF, BMP280, BH1750, SIM800L GSM, MAX98357A, `esp-dl`, KiCad | [Code](https://github.com/Sakib20050413/IoT-Rural-Lightning-Early-Warning-System) |
| **07** | **Bio-Acoustic Mosquito Vector Trap (WingBeat-TinyNet)** | Embedded | Research | ESP32-S3, C++, INMP441 I2S DMA, 512-Pt FFT, 395nm UV, LM393 IR, TinyML | [Live](https://mlpipeline-henna.vercel.app/) · [Code](https://github.com/Sakib20050413/Bio-Acoustic-Mosquito-AI-Trap) |
| **08** | **SmartSpend** — Personal Expense & Budget Analytics | Web | Completed | Python, Django, Chart.js, SQLite, Bootstrap 5 | [Live](https://smartspendcore.vercel.app/) · [Code](https://github.com/Sakib20050413/smartspend_core) |
| **09** | **CoWork API** — Multi-Tenant Booking Engine | Backend | Completed | Python 3.11, FastAPI, SQLAlchemy, PostgreSQL, Docker, JWT, Pytest | [Code](https://github.com/Sakib20050413/ICT_Fest_Hackathon_Preliminary) |
| **10** | **Library Management System** | Web | Completed | Python, Django, Relational DB, HTML5, CSS3, JavaScript | [Code](https://github.com/Sakib20050413/Library-Management-System) |

---

## Architecture

```mermaid
flowchart LR
    U["Browser\nDesktop & Mobile\nDark / Warm Cream"] -->|"HTTPS"| V["Vercel Edge\nPython WSGI"]
    V -->|"Static Assets"| W["WhiteNoise\nGLB · WebP · MP4 · CSS/JS"]
    V -->|"Views & APIs"| D["Django 5.1\nportfolio_project / core"]
    D -->|"Pooled SSL"| N[("Neon PostgreSQL")]
    D -->|"Media"| C["Cloudinary"]
    U -->|"WebGL"| T["Three.js v0.170 + Lenis\nCharacter Stage & Tech Spheres"]
```

| Layer | Stack |
| :--- | :--- |
| **3D & Motion** | Three.js `v0.170.0` (`GLTFLoader`, `RoomEnvironment`), Blender `5.3.0` (`avatar_scene.glb`), Lenis `1.1.18` |
| **Frontend** | Custom CSS tokens (Obsidian `#07080C` / Warm Cream `#F3ECE1`, Terracotta `#F06035` / Vermilion `#BA3E1A`, Cobalt `#64B5F6` / `#27517A`), `Space Grotesk`, `Plus Jakarta Sans`, `JetBrains Mono` |
| **Backend** | Python `3.11+`, Django `5.1`, WhiteNoise, JSON endpoints (`/api/profile.json`, `/api/contact/`, `/api/projects/<pk>/upvote/`) |
| **Data & Hosting** | Neon Serverless PostgreSQL, Cloudinary, Vercel Serverless (`sin1`) |
| **Security** | Environment-gated admin slug (`/admin/` → `404`), `django-axes` login lockout, CSRF middleware, strict response headers (`X-Frame-Options: DENY`, `nosniff`, `Referrer-Policy`), contact honeypot + rate limit, session-deduped atomic upvotes |
| **Academic Companion** | Procedural PHP 8 + MySQLi prepared-statement CRUD module ([`php_crud_module/`](./php_crud_module/)) with CSRF protection |

---

## Repository Structure

```text
sakib-portfolio/
├── portfolio_project/          # Django settings, WSGI entrypoint & URL routing
├── core/                       # Models, views, APIs, admin config & unit tests
│   ├── management/commands/    # Portfolio seed command
│   ├── migrations/             # Database schema migrations
│   └── tests.py                # Automated route, API & security tests
├── templates/                  # HTML templates (index, cv, privacy, terms, 404, admin)
├── static/
│   ├── models/                 # Rigged Blender 5.3 GLB (avatar_scene.glb)
│   ├── js/                     # Three.js dual-canvas stage controller (stage3d.js)
│   ├── css/                    # Dual-theme design system (portfolio.css)
│   ├── img/                    # Portrait, brand marks, OG card & project previews
│   └── video/                  # Inline h264_nvenc pipeline reel
├── php_crud_module/            # Procedural PHP 8 + MySQLi CRUD module (CSE 323/324)
├── docs/showcase/              # Live desktop, mobile & resume screenshots
├── SECURITY.md                 # Security posture & disclosure contact
└── LICENSE                     # All Rights Reserved license
```

---

## Academic Context

- **Course:** Web Technologies Theory (`CSE 323`) & Sessional (`CSE 324`)
- **Institution:** Dept. of Computer Science & Engineering, Bangladesh Army International University of Science and Technology (BAIUST), Cumilla
- **Student:** Md. Najmus Sakib Rahatul (`ID: 1119003`, 19th Batch, Level 3 Term 2)

---

## License

**Copyright &copy; 2026 Md. Najmus Sakib Rahatul. All Rights Reserved.**

This repository is public for grading, technical inspection, and portfolio review only. Copying, rebranding, redistributing, or deploying this site, its 3D assets, personal photography, or copy as your own work is not permitted without written permission. See [`LICENSE`](./LICENSE) and [`SECURITY.md`](./SECURITY.md).

---

## Links

- **Website:** [sakib-portfolio-green.vercel.app](https://sakib-portfolio-green.vercel.app/)
- **Resume:** [sakib-portfolio-green.vercel.app/cv/](https://sakib-portfolio-green.vercel.app/cv/)
- **Email:** [md.najmus.sakib.rahatul.2005@gmail.com](mailto:md.najmus.sakib.rahatul.2005@gmail.com)
- **LinkedIn:** [linkedin.com/in/md-najmus-sakib-rahatul-559a85285](https://www.linkedin.com/in/md-najmus-sakib-rahatul-559a85285/)
- **GitHub:** [github.com/Sakib20050413](https://github.com/Sakib20050413)
- **YouTube:** [youtube.com/@VaultAndSignal](https://www.youtube.com/@VaultAndSignal)
- **X:** [x.com/Rahatul2005](https://x.com/Rahatul2005)
- **LeetCode:** [leetcode.com/u/Sakib20050413](https://leetcode.com/u/Sakib20050413/)
