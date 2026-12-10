# Sakib Portfolio (`D:\projects\sakib-portfolio`) — Living Context Memory

## 1. Project Brief & Product Context
- **Mission:** Personal engineering portfolio and hidden Django Admin CMS (`https://sakib-portfolio-green.vercel.app/`) supporting BAIUST CSE `CSE 323/324` submission, AI/ML & full-stack internships, remote engineering roles, and freelance web projects.
- **Visual & Technical Direction (v6.0 — Unified Skinned Knit Avatar, 12-Rule Warm Cream/Dark, Capturable 3D Spheres & 52-Skill Explainers, `2026-12-10`):**
  - **Canvas #1 (`#heroAvatarCanvas`):** Unified Blender 5.3.0 (`v6.0`, `1.61 MB`) watertight quad-manifold knit sweater (`SKIN` + `SUBSURF` + packed `256×256` KnitAlbedo & KnitNormal maps + `SakibArmature` world-aligned skinning -> zero shoulder/elbow seams), 20 beveled Bezier Pixar hair ribbons, 3-part anatomical ears, expressive `MouthPivot` hover smile, continuous seated legs + sneakers flush at `Z=0`, designer 5-star chrome swivel studio chair with armrests (`Z=0.835`), strict **3-Pose Arm FSM** (Calm Idle Hero → Armrest About → On-Keycap Desk Typing, zero Hero typing!), dual procedural AO ground contact shadows (zero Cream Mode floating!), Mobile Hero upper-frame scrim (`0px` head-vs-name overlap), and offscreen WebGL GPU pause.
  - **12-Rule Vibrant Warm Cream (`#F3ECE1`/`#FAF5EC`) & Obsidian (`#07080C`) + Fonts:** Upgraded to `Space Grotesk` + `Plus Jakarta Sans` + `JetBrains Mono`, WCAG AA/AAA verified contrast (`>=5.1:1`), prominent framed Desktop Studio Portrait inside `#about` alongside bio, deduplicated all-rounder global copy across local SQLite & live Neon PostgreSQL.
  - **Canvas #2 (`#techSpheresCanvas`) & Verified Stack Explainers:** Magnetic-Inspect Raycast physics (hover slows sphere, scales `1.18x`, faces logo forward + frosted tooltip; click captures & filters matching skill below — zero runaway cursor repulsion!), paired with domain purpose subtitles, live `#skillInspector`, `"Show All Descriptions"` expanded view covering all 52 tools, and upgraded Universal ATS Resume (`/cv/`) with 2 achievement bullets per project + structured plain-text serializer.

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

## 4. Verification Ledger (`v6.0`)
- [x] `core/tests.py`: `9/9` unit tests passing
- [x] `web_antislop_audit.py` (`v13.1.0`): `PASS`, `100/100`, `0` findings, all 5 WCAG 2.2 signals `true`
- [x] Neon PostgreSQL (`neondb`) & local `db.sqlite3` seeded cleanly with deduplicated all-rounder global copy (`v6.0`)
- [x] Playwright Visual & E2E QA (`1440×900` Dark/Cream + `390×844` Mobile Cream Hero & Dark Desk + Verified Stack Explainers + `/cv/` Universal ATS Resume): `0` console errors, `0` broken images, `0px` overflow
- [x] Committed & deployed `v6.0` to `origin/main` -> `https://sakib-portfolio-green.vercel.app/` (cache-busted `?v=20261210v60` & `?v=60`)
