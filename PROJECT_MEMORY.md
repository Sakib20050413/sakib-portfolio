# Sakib Portfolio (`D:\projects\sakib-portfolio`) — Living Context Memory

## 1. Project Brief & Product Context
- **Mission:** Personal AI & software engineering portfolio and hidden Django Admin CMS (`https://sakib-portfolio-green.vercel.app/`) supporting BAIUST CSE `CSE 323/324` submission, AI/full-stack internship & remote job hunting, and real client freelance work (`D:\projects\income`).
- **Visual & Technical Direction (v3.0 — Atelier Neural Studio, `2026-12-09`):** Complete ground-up rebuild elevating Sakib's **AI Systems & Local LLM Builder** identity alongside his shipped web, embedded TinyML, and 3D video work:
  - **Bespoke Brand Logo:** Custom geometric `Neural Routing Prism (S // N)` vector mark (`static/img/brand/sakib-mark.svg`, `sakib-mark-light.svg`, `sakib-og-card.webp`).
  - **3 Real Hardware-Encoded Studio Videos (`static/video/`, Blender 5.3.0 EEVEE + `skia-python` + real `VAULT ZERO` renders + GTX 1060 `h264_nvenc`):** `sakib-studio-showreel.mp4` (`12.0s` 4-chapter Hero monitor + Cinema Theatre modal), `ai-memory-router.mp4` (`8.0s` live GGUF hot-swap telemetry), and `vault-3d-pipeline.mp4` (`8.8s` real cinema montage inside Flagship Card #04).
  - **Dedicated `01 / AI Architecture & Local LLM Lab`:** Interactive sandbox simulating Sakib's `AetherSwap` Memory-Budgeted On-Device Multi-Model AI Router across Mobile (`1024 MB` Metal) and Desktop (`6144 MB` GTX 1060 Vulkan + `Colibri` MoE) hardware profiles alongside his 4-Layer Dynamic MCP Agent Brain.

## 2. Locked Architecture & Stack
- **Backend:** Django 5.1.15 (`portfolio_project`, `core`), hidden Admin CMS at `/studio-7f3k/` (`/admin/` returns `404`), `/php_crud_module/`, `/cv/` (1-page white-paper ATS Resume), `/privacy/` & `/terms/` (Meta Live & Google OAuth legal endpoints), `/api/profile.json`, `/api/contact/` (honeypot + rate limit), `/api/projects/<pk>/upvote/`.
- **Database & Static Delivery:** Neon PostgreSQL (`DATABASE_URL` with `conn_max_age=0` on Vercel serverless + `conn_health_checks=True`), bundled `db.sqlite3` fallback (`/tmp/db.sqlite3`), `WHITENOISE_USE_FINDERS = True`, `WHITENOISE_MAX_AGE = 31536000`, and single WSGI route `/(.*) -> portfolio_project/wsgi.py` in `vercel.json`.
- **Frontend:** `static/css/atelier_neural.css` + `templates/core/index.html` + `Lenis 1.1.18` smooth scroll + `Instrument Serif` / `DM Sans` / `IBM Plex Mono`.

## 3. Active Context & Current State (`2026-12-09`)
- **Verified Live Data (Seeded in Local SQLite & Neon PostgreSQL):**
  - **10 Projects:** (1) Aloron Shop, (2) CodeQuest BD, (3) BAIUST Campus Lost & Found, (4) Automated AI Video & 3D Motion Pipeline (inline live video!), (5) AetherSwap — Memory-Budgeted On-Device Multi-Model AI Router (`AI_ML · Research`), (6) StormNet-Nano, (7) Bio-Acoustic Mosquito Vector Trap (WingBeat-TinyNet), (8) SmartSpend, (9) CoWork API, (10) Library Management System.
  - **53 Evidence-Labeled Skills** across 6 categories (including GGUF quantization, `llama.cpp` & `Colibri` MoE, MCP routing, `Kokoro-82M` & `faster-whisper`, `Unsloth` LoRA).
  - **5 Timeline Entries** + **4 Credentials** (`CSE Spring Fest 2026` LinkedIn Treasury `#949028609` + 3 `In Progress` HarvardX CS50 tracks) + **All Verified Socials**.

## 4. Verification Ledger
- [x] `core/tests.py`: `9/9` unit tests passing
- [x] `web_antislop_audit.py`: `PASS`, `100/100`, `0` findings
- [x] `fugu_hooks_engine.py --event video-audit`: `3/3 PASS` (`0.0s` black frames, `0.0s` static freeze, `yuv420p` `bt709`)
- [x] Neon PostgreSQL (`neondb`) & local `db.sqlite3` seeded with all `10` projects & `53` skills
- [x] Playwright 5-viewport QA (`360px`, `390px`, `768px`, `1440px`, `1920px`): `0` console errors, `0` broken images, `0px` horizontal overflow, live inline video playback & interactive AI router simulator verified in Light Paper & Dark Carbon modes
- [x] Deployed to GitHub `origin/main` -> Vercel live production (`https://sakib-portfolio-green.vercel.app/`)
