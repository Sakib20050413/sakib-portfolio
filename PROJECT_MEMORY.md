# Sakib Portfolio (`D:\projects\sakib-portfolio`) — Living Context Memory

## 1. Project Brief & Product Context
- **Mission:** Personal engineering portfolio and hidden Django Admin CMS (`https://sakib-portfolio-green.vercel.app/`) supporting BAIUST CSE `CSE 323/324` submission, AI/ML & full-stack internships, remote engineering roles, and freelance web projects.
- **Visual & Technical Direction (v5.1 — Refined 3D Studio, Mobile Parity & Universal ATS Resume, `2026-12-10`):** Complete clean-room architectural reconstruction inspired by `moncy.dev` / `MoncyDev/Portfolio-Website` using 100% original Blender 5.3.0 rigged `.glb` geometry, MIT/free `Three.js v0.170.0` (`GLTFLoader` + `RoomEnvironment`) + `Lenis`, and Sakib's verified portfolio data:
  - **Canvas #1 (`#heroAvatarCanvas` inside fixed `#characterStageWrap`):** Refined Blender 5.3.0 (`v4.1`) articulated 3D character + ergonomic white studio chair (`ChairGroup`, visibly supporting Sakib from `#about` through `#whatido` — never seated mid-air) + glowing developer workstation (`static/models/sakib_studio_3d.glb?v=51`, `1.42 MB`, NURBS-curved tapered sleeves + seamless shoulder/elbow joints, sculpted 4-finger+thumb typing hands, flush beveled crewneck collar + white inner tee, velvety dark-charcoal hair `rgb(46,44,54)` lit by dedicated Three.js top-back `hairLight` rim light for crisp Dark Mode separation). Full 4-stage desktop & 3-act mobile (`<1024px`) scroll choreography so phones also show Sakib seated at his glowing PC desk inside `#whatido` (`.mobile-desk-stage-slot`).
  - **Mobile Career Spine & Universal ATS Resume (`/cv/`):** Restored glowing vertical scroll-synced terracotta-slate timeline spine + orb + node dots on `<900px` mobile inside `#career`; rebuilt `/cv/` as a universal executive single-column A4 ATS resume (top Education section, clickable full LinkedIn/GitHub/email/WhatsApp header, 6 verified projects with Live & Code URLs, `Verified Credentials` Treasury `#949028609`, `Copy ATS Plain Text` & `Print / Save A4 PDF`, `break-inside: avoid`).
  - **Canvas #2 (`#techSpheresCanvas`):** Full-bleed borderless 3D physics arena featuring 26 always-alive buoyant glossy white porcelain tech-logo spheres (fixed Windows `MinAnimate=0` / `prefers-reduced-motion` silent freeze; click shockwave + mouse/touch scatter + manual `⌘K` motion pause toggle), followed by the Interactive Engineering Capabilities showcase (domain filter tabs, SVG icons, live search, proficiency dots).
  - **Content Accuracy & Backend Contact Transparency:** Humanized bio & project copy across local SQLite & live Neon PostgreSQL (zero AI-slop clichés); verified `200 OK` on all 9 project live/repo URLs; verified `POST /api/contact/` persists reliably to Neon PostgreSQL (`ContactMessage`, visible in the private admin dashboard), while instant Gmail inbox delivery activates once `EMAIL_HOST_USER` & `EMAIL_HOST_PASSWORD` (Gmail App Password) are configured in Vercel Environment Variables.

## 2. Locked Architecture & Stack
- **Backend:** Django 5.1.15 (`portfolio_project`, `core`), environment-gated private Admin CMS (`/admin/` returns `404`), `/php_crud_module/`, `/cv/` (Universal ATS Resume), `/privacy/` & `/terms/`, `/api/profile.json`, `/api/contact/` (honeypot + rate limit), `/api/projects/<pk>/upvote/`.
- **Database & Static Delivery:** Neon PostgreSQL (`DATABASE_URL`, `conn_max_age=0`, `conn_health_checks=True`), bundled `db.sqlite3` fallback (`/tmp/db.sqlite3`), `WHITENOISE_USE_FINDERS = True`, `WHITENOISE_MAX_AGE = 31536000`, single WSGI route in `vercel.json`.
- **Frontend:** `templates/core/index.html` + `static/css/moncy_sakib_3d.css` + `static/js/sakib_3d_stage.js` (ES module via `<script type="importmap">`, `Three.js v0.170.0`) + `Lenis 1.1.18` + `Syne` / `Geist` / `IBM Plex Mono`.

## 3. Active Context & Current State (`2026-12-10`)
- **Verified Live Data (Seeded in Local SQLite & Neon PostgreSQL):**
  - **9 Real Projects:** (1) Aloron Shop, (2) CodeQuest BD, (3) BAIUST Campus Lost & Found, (4) Automated AI Video & 3D Motion Pipeline (inline live `vault-3d-pipeline.mp4`), (5) StormNet-Nano, (6) Bio-Acoustic Mosquito Vector Trap (WingBeat-TinyNet), (7) SmartSpend, (8) CoWork API, (9) Library Management System.
  - **Evidence-Labeled Skills** across 6 honest categories (Proficient / Used in projects / Currently learning).
  - **5 Timeline Entries** + **1 Verified LinkedIn Certificate** (`Certificate of Appreciation — Volunteer (CSE Spring Fest 2026)`, Treasury `#949028609`; additional certificates can be added anytime via the private Admin CMS or seed command) + **All Verified Socials** (GitHub, LinkedIn, X, Facebook, Instagram, YouTube, LeetCode, Kaggle, WhatsApp).
  - **Rollback Safety:** Previous v5.0 commit `98b86c0`, v3.0 `33968bd`, v2.0 `a0fcd56`, and v1.0 `6535b9b` preserved on Git history.

## 4. Verification Ledger (`v5.1`)
- [x] `core/tests.py`: `9/9` unit tests passing
- [x] `web_antislop_audit.py`: `PASS`, `100/100`, `0` findings
- [x] External URL & Backend Contact Audit: all 9 project live & GitHub URLs verified `200 OK`; `POST /api/contact/` & upvote API verified live E2E
- [x] Neon PostgreSQL (`neondb`) & local `db.sqlite3` seeded cleanly with humanized copy (`v5.1`)
- [x] Playwright Visual & E2E QA (`1440×900` Dark/Day + `390×844` Mobile Desk & Mobile Career Spine + `/cv/` Universal ATS Resume): `0` console errors, `0px` overflow, refined hair/collar/arms/chair verified
- [x] Committed & deployed `v5.1` to `origin/main` -> `https://sakib-portfolio-green.vercel.app/` (cache-busted `?v=20261210v51` & `?v=51`)
