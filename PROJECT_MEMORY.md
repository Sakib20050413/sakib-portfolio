# Sakib Portfolio (`D:\projects\sakib-portfolio`) — Living Context Memory

## 1. Project Brief & Product Context
- **Mission:** Personal engineering portfolio & hidden Django Admin CMS (`https://sakib-portfolio-green.vercel.app/`) supporting both BAIUST CSE `CSE 323/324` Web Technology submission and real part-time remote engineering / freelance hiring (`D:\projects\income`).
- **Visual Direction:** Hybrid **Cosmos Obsidian × Moncy 3D Studio** (`DESIGN.md`): Matte Obsidian (`#070709`) + Warm Chalk (`#F4F2EE`) + Signal Lime (`#C8FF2E`) + Precision Amber (`#E89B3C`) in dark mode, and Warm Studio Paper (`#F4F3EE`) + Obsidian (`#0E0F12`) in light mode. Zero `#6366f1` purple slop, zero emoji icons, zero fake macOS traffic-light mockups.

## 2. Locked Architecture & Stack
- **Backend:** Django 5.1.15 (`portfolio_project`, `core`), hidden Admin CMS at `/studio-7f3k/` (`/admin/` returns 404), `/php_crud_module/`, `/cv/` (1-page white-paper ATS Resume), `/privacy/` & `/terms/` (Meta Live & Google OAuth legal endpoints), `/api/profile.json`, `/api/contact/`, `/api/projects/<pk>/upvote/`.
- **Database & Media:** Neon PostgreSQL (`DATABASE_URL` with `conn_max_age=0` on Vercel serverless + `conn_health_checks=True`), resilient bundled `db.sqlite3` fallback (`/tmp/db.sqlite3`), WhiteNoise static compression, and Cloudinary storage when `CLOUDINARY_URL` is configured.
- **3D & Motion Frontend:** `Three.js v0.170.0` native ES importmap (`static/js/cosmos_3d_stage.js` — procedural 5-layer PBR ESP32-S3 hardware/AI core with `RoomEnvironment` & interactive Exploded View), `GSAP 3.12`, `Lenis` smooth scroll, `Space Grotesk` + `Plus Jakarta Sans` + `IBM Plex Mono`, fluid edge-to-edge `.stage-shell` (`min(94vw, 1680px)`).
- **Verified Visual Assets (`static/img/projects/`):** Real Playwright/Chromium live captures (`aloron-shop.webp`, `codequest-bd.webp`, `campus-lost-found.webp`, `smartspend.webp`), real Blender 5.3.0 Cycles/Eevee studio hardware renders (`stormnet-nano-3d.webp`, `wingbeat-tinynet-3d.webp`), and real 3-frame render showcase (`ai-video-pipeline.webp`).

## 3. Active Context & Current State (`2026-12-09`)
- **Verified Live Data:** 9 projects (Aloron Shop Next.js 16 + Prisma + Supabase #1 Flagship, CodeQuest BD, BAIUST Campus Lost & Found, Automated AI Video & 3D Pipeline, StormNet-Nano, WingBeat-TinyNet, SmartSpend, CoWork API, Library Management), 52 evidence-labeled skills across 6 categories, 5 timeline entries synced with LinkedIn (`BAIUST Feb 2024 – Feb 2028`), 1 verified LinkedIn certificate (`CSE Spring Fest 2026` Treasury `#949028609`) + 3 transparently labeled `In Progress` HarvardX CS50 tracks, and all verified social networks (GitHub, LinkedIn, WhatsApp, X, Facebook, Instagram, YouTube, LeetCode).

## 4. Verification Ledger
- [x] `core/tests.py`: `9/9` unit tests passing (`0.246s`)
- [x] `web_antislop_audit.py`: `PASS`, `100/100`, `0` findings across `125` files
- [x] Neon PostgreSQL (`neondb`) migrated (`0001` + `0002`) & seeded (`9` projects, `52` skills, `5` experiences, `4` certs)
- [x] Playwright visual QA verified: `0` console errors, live Three.js 3D WebGL hero & Exploded View verified, Light Mode WCAG AAA verified, `0px` horizontal overflow at `1440px`, `390px`, and `360px`
- [x] Deployed to GitHub `origin/main` -> Vercel auto-deploy (`https://sakib-portfolio-green.vercel.app/`)
