# Sakib Portfolio (`D:\projects\sakib-portfolio`) — Living Context Memory

## 1. Project Brief & Product Context
- **Mission:** Personal engineering portfolio and hidden Django Admin CMS (`https://sakib-portfolio-green.vercel.app/`) supporting BAIUST CSE `CSE 323/324` submission, AI/ML & full-stack internships, remote engineering roles, and freelance web projects.
- **Visual & Technical Direction (v4.0 — 3D Spatial Studio, `2026-12-09`):** Complete clean-room architectural reconstruction inspired by `moncy.dev` / `MoncyDev/Portfolio-Website` using 100% original code, MIT/free `Three.js v0.170.0` + `Lenis`, and Sakib's own likeness & verified portfolio data:
  - **Canvas #1 (`#heroAvatarCanvas`):** Original Pixar/Spline-grade 3D bust modeled from Sakib's real portrait (`sakib-3d-avatar.webp` + `sakib-3d-depth.webp`), rendered with a real-time GLSL depth-map parallax & cursor-tracking terracotta/slate rim-light shader, orbiting 3D halo rings, and a live `3D Avatar ⇄ Real Photo` stage switcher (`sakib-portrait.webp` uses smooth volumetric dome parallax with zero ghosting).
  - **Canvas #2 (`#techSpheresCanvas`):** Interactive 3D physics arena featuring 18 colliding studio-lit ceramic/metallic tech stack spheres repelling dynamically from the user's cursor.
  - **Content Accuracy Update:** Removed unbuilt `AetherSwap` AI concept and uncompleted `In Progress` CS50 courses per Sakib's explicit request; updated primary email to `md.najmus.sakib.rahatul.2005@gmail.com` (`mdnajmussakib2003@gmail.com` retained as secondary); positioned honestly as `Aspiring AI Engineer · Full-Stack Developer`.

## 2. Locked Architecture & Stack
- **Backend:** Django 5.1.15 (`portfolio_project`, `core`), hidden Admin CMS at `/studio-7f3k/` (`/admin/` returns `404`), `/php_crud_module/`, `/cv/` (1-page ATS Resume), `/privacy/` & `/terms/`, `/api/profile.json`, `/api/contact/` (honeypot + rate limit), `/api/projects/<pk>/upvote/`.
- **Database & Static Delivery:** Neon PostgreSQL (`DATABASE_URL`, `conn_max_age=0`, `conn_health_checks=True`), bundled `db.sqlite3` fallback (`/tmp/db.sqlite3`), `WHITENOISE_USE_FINDERS = True`, `WHITENOISE_MAX_AGE = 31536000`, single WSGI route in `vercel.json`.
- **Frontend:** `templates/core/index.html` + `static/css/moncy_sakib_3d.css` + `static/js/sakib_3d_stage.js` (ES module via `<script type="importmap">`, `Three.js v0.170.0`) + `Lenis 1.1.18` + `Syne` / `Geist` / `IBM Plex Mono`.

## 3. Active Context & Current State (`2026-12-09`)
- **Verified Live Data (Seeded in Local SQLite & Neon PostgreSQL):**
  - **9 Real Projects:** (1) Aloron Shop, (2) CodeQuest BD, (3) BAIUST Campus Lost & Found, (4) Automated AI Video & 3D Motion Pipeline (inline live `vault-3d-pipeline.mp4`), (5) StormNet-Nano, (6) Bio-Acoustic Mosquito Vector Trap (WingBeat-TinyNet), (7) SmartSpend, (8) CoWork API, (9) Library Management System.
  - **Evidence-Labeled Skills** across 6 honest categories (Proficient / Used in projects / Currently learning).
  - **5 Timeline Entries** + **1 Verified LinkedIn Certificate** (`Certificate of Appreciation — Volunteer (CSE Spring Fest 2026)`, Treasury `#949028609`) + **All Verified Socials** (GitHub, LinkedIn, X, Facebook, Instagram, YouTube, LeetCode, Kaggle, WhatsApp).
  - **Rollback Safety:** Previous v3.0 commit `33968bd` (Atelier Neural Studio), v2.0 `a0fcd56`, and v1.0 `6535b9b` preserved on Git history.

## 4. Verification Ledger
- [x] `core/tests.py`: `9/9` unit tests passing
- [x] `web_antislop_audit.py`: `PASS`, `100/100`, `0` findings
- [x] Neon PostgreSQL (`neondb`) & local `db.sqlite3` seeded cleanly (9 projects, 1 verified cert, `md.najmus.sakib.rahatul.2005@gmail.com`)
- [x] Playwright 6-viewport visual QA (`360×800`, `390×844`, `768×1024`, `1366×768`, `1440×900`, `1920×1080`): `0` console errors, `0` broken images, `0px` horizontal overflow, both WebGL canvases live, Dark & Light Paper parity, `3D Avatar ⇄ Real Photo` verified, Case Study drawer + filters + `⌘K` verified
- [x] Committed & deployed to `origin/main` -> `https://sakib-portfolio-green.vercel.app/`
