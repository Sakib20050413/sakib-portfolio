# Sakib Portfolio (`D:\projects\sakib-portfolio`) — Living Context Memory

## 1. Project Brief & Product Context
- **Mission:** Personal engineering portfolio & hidden Django Admin CMS (`https://sakib-portfolio-green.vercel.app/`) supporting both BAIUST CSE `CSE 323/324` Web Technology submission and real part-time remote engineering / freelance hiring (`D:\projects\income`).
- **Visual Direction (v2 — Atelier Editorial, `2026-12-09`):** Complete zero-AI-slop redesign modeled after viral human-crafted software engineer portfolios (`dennissnellenberg.com`, `rauno.me`, `emilkowal.ski`, `paco.me`). Warm Swiss-Editorial Paper (`#F6F5F0`) default + optional Warm Charcoal (`#111110`) dark mode, `Instrument Serif` italic + `DM Sans` + `IBM Plex Mono`, Terracotta (`#C84B28`) single accent, museum-mat gallery previews, Dennis Snellenberg spring-damped floating cursor preview for Archive rows, Swiss typographic ledgers, `⌘K` Quick Command Palette, Slide-Over Case Study Sheet, and deep-charcoal `#141413` closing contact stage with magnetic orb. *(Previous Hybrid Cosmos × Moncy 3D build remains cleanly preserved at commit `a0fcd56` for easy `git revert` if ever desired.)*

## 2. Locked Architecture & Stack
- **Backend:** Django 5.1.15 (`portfolio_project`, `core`), hidden Admin CMS at `/studio-7f3k/` (`/admin/` returns `404`), `/php_crud_module/`, `/cv/` (1-page white-paper ATS Resume), `/privacy/` & `/terms/` (Meta Live & Google OAuth legal endpoints), `/api/profile.json`, `/api/contact/` (honeypot + rate limit), `/api/projects/<pk>/upvote/`.
- **Database & Static Delivery:** Neon PostgreSQL (`DATABASE_URL` with `conn_max_age=0` on Vercel serverless + `conn_health_checks=True`), bundled `db.sqlite3` fallback (`/tmp/db.sqlite3`), `WHITENOISE_USE_FINDERS = True`, `WHITENOISE_MAX_AGE = 31536000`, and single WSGI route `/(.*) -> portfolio_project/wsgi.py` in `vercel.json` so all `/static/` assets return `200 OK` on Vercel.
- **Frontend:** `static/css/atelier_editorial.css` + `templates/core/index.html` + `Lenis 1.1.18` smooth scroll + `Instrument Serif` / `DM Sans` / `IBM Plex Mono`.
- **Verified Visual Assets (`static/img/projects/`):** Real Playwright/Chromium live captures (`aloron-shop.webp`, `codequest-bd.webp`, `campus-lost-found.webp`, `smartspend.webp`), real Blender 5.3.0 studio hardware renders (`stormnet-nano-3d.webp`, `wingbeat-tinynet-3d.webp`), and real 3-frame render showcase (`ai-video-pipeline.webp`).

## 3. Active Context & Current State (`2026-12-09`)
- **Verified Live Data:** 9 projects (Aloron Shop Next.js 16 + Prisma + Supabase #1 Flagship, CodeQuest BD, BAIUST Campus Lost & Found, Automated AI Video & 3D Pipeline, StormNet-Nano, WingBeat-TinyNet, SmartSpend, CoWork API, Library Management), 52 evidence-labeled skills across 6 categories, 5 timeline entries synced with LinkedIn (`BAIUST Feb 2024 – Feb 2028`), 1 verified LinkedIn certificate (`CSE Spring Fest 2026` Treasury `#949028609`) + 3 transparently labeled `In Progress` HarvardX CS50 tracks, and all verified social networks (GitHub, LinkedIn, WhatsApp, X, Facebook, Instagram, YouTube, LeetCode).

## 4. Verification Ledger
- [x] `core/tests.py`: `9/9` unit tests passing
- [x] `web_antislop_audit.py`: `PASS`, `100/100`, `0` findings
- [x] Neon PostgreSQL (`neondb`) migrated (`0001` + `0002`) & seeded (`9` projects, `52` skills, `5` experiences, `4` certs)
- [x] Playwright visual QA verified: `0` console errors, `0` broken images, Light Paper & Dark Charcoal modes verified, Slide-Over Case Study Sheet + `⌘K` Command Palette + smart filter auto-collapse verified, `0px` horizontal overflow across `360px`, `390px`, `768px`, `1440px`, and `1920px`
- [x] Deployed to GitHub `origin/main` -> Vercel live production (`https://sakib-portfolio-green.vercel.app/`)
