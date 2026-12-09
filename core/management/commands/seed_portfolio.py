from django.core.management.base import BaseCommand
from core.models import (
    SiteSettings,
    About,
    SkillGroup,
    Skill,
    Project,
    Experience,
    Certificate,
)


def run_canonical_seed():
    """Seeds the database with Sakib's 100% verified, evidence-backed portfolio content."""
    # 1. Site Settings (Update or Create Singleton)
    settings_defaults = {
        "site_name": "Sakib // AI Systems & Full-Stack",
        "full_name": "Md Najmus Sakib Rahatul",
        "role_title": "AI Systems & Local LLM Builder · Full-Stack Engineer",
        "tagline": (
            "Architecting memory-budgeted local AI routers, multi-agent MCP workflows, "
            "production Next.js & Django web platforms, and ESP32-S3 Edge-AI hardware."
        ),
        "hero_photo_url": "https://avatars.githubusercontent.com/u/166808901?v=4",
        "resume_url": "/cv/",
        "primary_email": "mdnajmussakib2003@gmail.com",
        "secondary_email": "md.najmus.sakib.rahatul.2005@gmail.com",
        "whatsapp_number": "8801615869724",
        "github_url": "https://github.com/Sakib20050413",
        "linkedin_url": "https://www.linkedin.com/in/md-najmus-sakib-rahatul-559a85285/",
        "kaggle_url": "",
        "twitter_url": "https://x.com/Rahatul2005",
        "facebook_url": "https://www.facebook.com/Sakib200513",
        "instagram_url": "https://www.instagram.com/sakib200513/",
        "leetcode_url": "https://leetcode.com/u/Sakib20050413/",
        "youtube_url": "https://www.youtube.com/@VaultAndSignal",
        "upwork_url": "",
        "fiverr_url": "",
        "credly_url": "",
        "seo_title": "Md Najmus Sakib Rahatul — AI Systems, Local LLMs & Full-Stack Engineer",
        "seo_description": (
            "Portfolio of Md Najmus Sakib Rahatul (BAIUST CSE): On-device GGUF AI routing & MCP agent systems, "
            "shipped Next.js 16 & Django 5 web platforms, ESP32-S3 TinyML hardware, and 3D NVENC pipelines."
        ),
        "theme_toggle_enabled": True,
        "show_exploring_section": True,
        "exploring_title": "On-Device Multi-Model AI & Edge DSP",
        "exploring_text": (
            "Designing a cross-device memory-budgeted local AI engine where a ~398 MB resident Q4_K_M GGUF "
            "Master Router hot-swaps task-specialist micro-models from disk within strict <1 GB mobile and "
            "6 GB VRAM desktop pools (llama.cpp / Colibri MoE), alongside 512-point FFT & esp-dl on ESP32-S3."
        ),
    }
    SiteSettings.objects.update_or_create(id=1, defaults=settings_defaults)

    # 2. About Section (Update or Create Singleton)
    about_defaults = {
        "headline": "Shipping dependable software across web, hardware, and media automation.",
        "bio_paragraph_1": (
            "I am a 3rd-year Computer Science & Engineering undergraduate at Bangladesh Army International "
            "University of Science and Technology (BAIUST), Cumilla (Feb 2024 – Feb 2028). My work centers on "
            "building practical, deployed systems—from full-stack Next.js and Django 5 applications backed by "
            "PostgreSQL/Supabase to hardware prototypes running real-time signal processing on ESP32-S3."
        ),
        "bio_paragraph_2": (
            "Outside coursework, I build automated 2D/3D video production workflows combining Blender Python, "
            "Skia graphics, and GPU-accelerated FFmpeg pipelines, and I am actively available for part-time "
            "remote software roles (evening/night UTC+6), internships, and freelance engineering contracts."
        ),
        "education": "B.Sc. in CSE · BAIUST, Cumilla (Level 3, Term 2 · Feb 2024 – Feb 2028)",
        "location": "Cumilla / Dhaka, Bangladesh (UTC+6)",
        "availability": "Open to Part-Time Remote Roles (Evening/Night UTC+6), Internships & Freelance",
    }
    About.objects.update_or_create(id=1, defaults=about_defaults)

    # 3. Technical Skills (6 Clean Categories, Evidence-Backed Honest Labels)
    SkillGroup.objects.all().delete()
    skill_groups_data = [
        (
            "Programming Languages",
            1,
            [
                ("Python", "Proficient", 1),
                ("JavaScript (ES6+)", "Proficient", 2),
                ("TypeScript", "Used in projects", 3),
                ("C / C++", "Used in projects", 4),
                ("SQL", "Used in projects", 5),
                ("HTML5 & Semantic Web", "Proficient", 6),
                ("CSS3 & Modern Layouts", "Proficient", 7),
                ("PHP", "Used in projects", 8),
                ("Bash / PowerShell", "Used in projects", 9),
            ],
        ),
        (
            "Full-Stack & Backend",
            2,
            [
                ("Next.js 16 (App Router)", "Used in projects", 1),
                ("Django 5 (MVT & ORM)", "Proficient", 2),
                ("React & Hooks", "Used in projects", 3),
                ("FastAPI", "Used in projects", 4),
                ("Prisma ORM", "Used in projects", 5),
                ("NextAuth v5 / JWT", "Used in projects", 6),
                ("Tailwind CSS", "Proficient", 7),
                ("RESTful API Design", "Proficient", 8),
                ("Bootstrap 5", "Proficient", 9),
            ],
        ),
        (
            "Databases & Cloud Infra",
            3,
            [
                ("PostgreSQL", "Proficient", 1),
                ("Supabase Cloud DB", "Used in projects", 2),
                ("Neon Serverless Postgres", "Used in projects", 3),
                ("SQLite", "Proficient", 4),
                ("MySQL", "Used in projects", 5),
                ("Vercel Deployments", "Proficient", 6),
                ("Cloudinary Media CDN", "Used in projects", 7),
                ("Docker & Containers", "Used in projects", 8),
                ("Render & Gunicorn/WhiteNoise", "Proficient", 9),
            ],
        ),
        (
            "AI Systems, Local LLMs & 3D Media",
            4,
            [
                ("Local LLM Quantization (GGUF)", "Used in projects", 1),
                ("llama.cpp & Colibri MoE", "Used in projects", 2),
                ("Model Context Protocol (MCP)", "Used in projects", 3),
                ("Kokoro-82M & faster-whisper", "Used in projects", 4),
                ("Blender 5.3 Python (bpy)", "Used in projects", 5),
                ("Skia 2D & FFmpeg NVENC", "Used in projects", 6),
                ("SQLite FTS5 & RAG Retrieval", "Used in projects", 7),
                ("Unsloth LoRA Fine-Tuning", "Learning", 8),
                ("PyTorch Fundamentals", "Learning", 9),
                ("Three.js & GSAP/Lenis", "Used in projects", 10),
            ],
        ),
        (
            "Embedded Systems & Edge AI",
            5,
            [
                ("ESP32-S3 Dual-Core (N16R8)", "Used in projects", 1),
                ("Radix-2 FFT Signal Processing", "Used in projects", 2),
                ("I2S DMA Audio (INMP441)", "Used in projects", 3),
                ("Edge TinyML / esp-dl", "Learning", 4),
                ("AS3935 RF & BMP280 Sensors", "Used in projects", 5),
                ("SIM800L GSM & MAX98357A", "Used in projects", 6),
                ("I2C, SPI & UART Buses", "Used in projects", 7),
                ("KiCad PCB Schematics", "Learning", 8),
            ],
        ),
        (
            "Developer Tools & QA",
            6,
            [
                ("Git & GitHub Workflows", "Proficient", 1),
                ("Linux & CLI Tooling", "Used in projects", 2),
                ("Pytest & Automated Testing", "Used in projects", 3),
                ("Playwright & Browser QA", "Used in projects", 4),
                ("Chrome DevTools Profiling", "Proficient", 5),
                ("Postman API Testing", "Used in projects", 6),
                ("Figma UI Prototyping", "Used in projects", 7),
                ("VS Code & Vite Tooling", "Proficient", 8),
            ],
        ),
    ]

    skill_objs = []
    for g_name, g_order, skills in skill_groups_data:
        grp = SkillGroup.objects.create(name=g_name, order=g_order, visible=True)
        for s_name, s_level, s_order in skills:
            skill_objs.append(
                Skill(group=grp, name=s_name, level_label=s_level, order=s_order, visible=True)
            )
    Skill.objects.bulk_create(skill_objs)

    # 4. Featured Projects & Real Case Studies (9 Verified Projects with Real Visuals)
    Project.objects.all().delete()
    projects_data = [
        {
            "title": "Aloron Shop — Full-Stack E-Commerce Platform",
            "slug": "aloron-shop",
            "category": "WEB",
            "summary": "Production Bengali-first gadget e-commerce store engineered with Next.js 16, Prisma, Supabase PostgreSQL, and automated checkout tests.",
            "description": (
                "Problem & Motivation:\n"
                "Local F-commerce sellers in Bangladesh rely on manual Messenger threads for orders, causing slow replies, "
                "inventory errors, and abandoned carts on mobile connections.\n\n"
                "Role & Architecture:\n"
                "Sole full-stack developer. Built on Next.js 16 App Router, TypeScript, Tailwind CSS, Framer Motion, Prisma ORM, "
                "and Supabase PostgreSQL with NextAuth v5 JWT/Google authentication and live Vercel edge deployment.\n\n"
                "Key Engineering Decisions & Verification:\n"
                "Implemented instant debounced catalog search, dynamic variant pricing, persistent cart state, bKash/COD checkout "
                "validation, WhatsApp support handoff, and automated Node/TSX test suites covering checkout and security paths."
            ),
            "tech_stack_csv": "Next.js 16, TypeScript, Prisma ORM, Supabase PostgreSQL, NextAuth v5, Tailwind CSS",
            "repo_url": "https://github.com/Sakib20050413/aloron-shop",
            "live_url": "https://aloron-shop.vercel.app/",
            "cover_image_url": "/static/img/projects/aloron-shop.webp",
            "order": 1,
            "featured": True,
            "status": "Completed",
            "upvotes": 48,
        },
        {
            "title": "CodeQuest BD — Interactive Coding & 2D/3D Game LMS",
            "slug": "codequest-bd",
            "category": "WEB",
            "summary": "Gamified programming education platform uniting in-browser multi-language code execution with interactive 2D/3D rover challenges.",
            "description": (
                "Problem & Motivation:\n"
                "Introductory CS students lose momentum when learning loops, conditionals, and data structures through dry "
                "text-only terminals without visual feedback.\n\n"
                "Role & Architecture:\n"
                "Architected and shipped as a CSE 323/324 flagship platform using Django 5, HTML5 Canvas, Three.js, Tailwind CSS, "
                "and sandboxed cloud compiler APIs (Judge0 / Piston) with live AST-checked challenges and QR-verifiable certificates.\n\n"
                "Key Engineering Decisions:\n"
                "Separated client-side 60fps simulation rendering from sandboxed backend code execution, supporting Python, C, "
                "C++, JavaScript, and web tracks alongside an instructor CRUD curriculum portal."
            ),
            "tech_stack_csv": "Django 5, Python, Three.js, HTML5 Canvas, Tailwind CSS, Piston API",
            "repo_url": "https://github.com/Sakib20050413/codequest-bd",
            "live_url": "https://codequest-bd.vercel.app/",
            "cover_image_url": "/static/img/projects/codequest-bd.webp",
            "order": 2,
            "featured": True,
            "status": "Completed",
            "upvotes": 39,
        },
        {
            "title": "BAIUST Campus Lost & Found",
            "slug": "campus-lost-and-found",
            "category": "WEB",
            "summary": "Centralized university recovery portal with student verification and a 4-factor weighted matching engine across 14 campus zones.",
            "description": (
                "Problem & Motivation:\n"
                "Fragmented posts across unofficial university Facebook groups left misplaced ID cards, calculators, and lab "
                "gear unclaimed across 14 BAIUST campus zones.\n\n"
                "Role & Architecture:\n"
                "Team Leader (Team 03, BAIUST Computer Club Django Internship). Built with Django 5 MVT, Supabase PostgreSQL "
                "(with resilient serverless SQLite fallback), WhiteNoise, and Bootstrap 5.\n\n"
                "Key Engineering Decisions:\n"
                "Engineered a 0–100% multi-factor matching heuristic scoring item category (30%), campus zone (25%), date "
                "proximity (15%), and keyword similarity (30%), combined with custody verification and private claim handoffs."
            ),
            "tech_stack_csv": "Python, Django 5, PostgreSQL, Supabase, WhiteNoise, JavaScript",
            "repo_url": "https://github.com/Sakib20050413/baiust-campus-lost-and-found",
            "live_url": "https://baiust-campus-lost-and-found.vercel.app/",
            "cover_image_url": "/static/img/projects/campus-lost-found.webp",
            "order": 3,
            "featured": True,
            "status": "Completed",
            "upvotes": 44,
        },
        {
            "title": "Automated AI Video & 3D Motion Pipeline",
            "slug": "ai-video-3d-motion-pipeline",
            "category": "VIDEO_3D",
            "summary": "End-to-end Python, Blender 5.3, Skia 2D & GTX 1060 NVENC studio pipeline automating broadcast-loudness 1080p vertical & long-form videos.",
            "description": (
                "Problem & Motivation:\n"
                "Manual short-form and documentary video production creates severe editing bottlenecks when scaling consistent "
                "visual storytelling across multiple branded channels.\n\n"
                "Role & Architecture:\n"
                "Sole architect. Engineered a local Python + Node.js render orchestrator combining headless Blender 5.3 Eevee/Cycles "
                "scenes, Skia 2D procedural motion graphics, faster-whisper word-level caption alignment, and GTX 1060 h264_nvenc "
                "hardware encoding.\n\n"
                "Key Engineering Decisions & Verified Outputs:\n"
                "Enforced BT.709 color-range integrity, broadcast -14/-16 LUFS audio mastering with background ducking, automated "
                "visual/black-frame QA gates, and YouTube/Facebook Graph API publishing across live channels."
            ),
            "tech_stack_csv": "Python, Blender 5.3, Skia 2D, FFmpeg h264_nvenc, faster-whisper, Node.js",
            "repo_url": "https://github.com/Sakib20050413",
            "live_url": "https://www.youtube.com/@VaultAndSignal",
            "cover_image_url": "/static/img/projects/ai-video-pipeline.webp",
            "order": 4,
            "featured": True,
            "status": "Completed",
            "upvotes": 34,
        },
        {
            "title": "AetherSwap — Memory-Budgeted On-Device Multi-Model AI Router",
            "slug": "aetherswap-local-ai-router",
            "category": "AI_ML",
            "summary": "Cross-device local AI architecture hot-swapping quantized GGUF specialist micro-models via a ~398 MB resident Master Router within <1 GB mobile & 6 GB GPU pools.",
            "description": (
                "Problem & Motivation:\n"
                "Running capable multi-domain AI locally on everyday smartphones (6–12 GB shared RAM) and mid-range PCs "
                "(6 GB VRAM / 16 GB RAM) fails when monolithic models exceed resident memory or rely on paid cloud APIs.\n\n"
                "Architecture & Capstone R&D Blueprint:\n"
                "Conceived a unified single-chat orchestrator backed by a Policy/RBAC Gate and a pinned ~398 MB Q4_K_M GGUF "
                "Master Router (SmolLM2-360M / Qwen2.5-0.5B) that classifies user intent and dynamically streams/swaps "
                "task-specific specialist micro-models (Code, Signal-DSP, Motion/3D, Bilingual SQL) from flash/SSD into RAM.\n\n"
                "Hardware Profiles & Current Status:\n"
                "Designed around two shared runtime profiles—Mobile Edge (~1024 MB active ceiling via llama.cpp Metal/NPU) "
                "and Desktop Workstation (GTX 1060 6 GB Vulkan + Colibri MoE expert streaming + SQLite FTS5 procedural recall). "
                "Currently in active BAIUST Capstone & local Python orchestrator R&D."
            ),
            "tech_stack_csv": "Python, GGUF Q4_K_M, llama.cpp, Colibri MoE, SQLite FTS5, MCP Routing, Unsloth LoRA",
            "repo_url": "https://github.com/Sakib20050413",
            "live_url": "",
            "cover_image_url": "/static/img/projects/ai-router-arch.webp",
            "order": 5,
            "featured": True,
            "status": "Research",
            "upvotes": 46,
        },
        {
            "title": "StormNet-Nano — IoT Rural Lightning Early Warning Box",
            "slug": "iot-rural-lightning-early-warning",
            "category": "EMBEDDED",
            "summary": "Off-grid ESP32-S3 telemetry station fusing AS3935 RF strike sensing, optical/pressure drops, SIM800L GSM SMS & Bangla voice alerts.",
            "description": (
                "Problem & Motivation:\n"
                "Sudden cloud-to-ground lightning strikes cause preventable casualties among rural farmers working in open "
                "agricultural fields across Bangladesh without localized alerts.\n\n"
                "Role & Hardware Architecture (CSE 301 IDP — Team BlackBerry):\n"
                "Team Leader working under Supervisor Arifur Rahaman. Designed around an ESP32-S3 N16R8 fusing I2C sensors "
                "(BH1750 optical darkening, MLX90614 sky IR, BMP280 barometric drop, AHT20, SH1106 OLED) with an AS3935 RF "
                "lightning detector (IRQ GPIO 4), MAX98357A I2S 3W Bangla voice alert, and SIM800L GSM SMS uplink.\n\n"
                "Constraints & Current Status:\n"
                "Dual LM2596S buck rails (5.00V logic + 4.10V high-current GSM burst) with KiCad schematic work and esp-dl "
                "4-class risk fusion under active prototype testing."
            ),
            "tech_stack_csv": "ESP32-S3 N16R8, AS3935 RF, BMP280, BH1750, SIM800L GSM, MAX98357A, esp-dl, KiCad",
            "repo_url": "https://github.com/Sakib20050413/IoT-Rural-Lightning-Early-Warning-System",
            "live_url": "",
            "cover_image_url": "/static/img/projects/stormnet-nano-3d.webp",
            "order": 6,
            "featured": True,
            "status": "Research",
            "upvotes": 41,
        },
        {
            "title": "Bio-Acoustic Mosquito Vector Trap (WingBeat-TinyNet)",
            "slug": "bio-acoustic-mosquito-trap",
            "category": "EMBEDDED",
            "summary": "Target-selective ESP32-S3 smart trap executing 512-point Hann-windowed Radix-2 FFT via I2S DMA to isolate mosquito wingbeats.",
            "description": (
                "Problem & Motivation:\n"
                "Broad-spectrum chemical pesticides harm beneficial pollinators and drive insecticide resistance in residential "
                "and agricultural ecosystems.\n\n"
                "Role & Hardware Architecture (CSE 326 — Team BlackBerry):\n"
                "Team Leader under Supervisor Md. Fahim Kabir Chowdhury. Captures 16 kHz audio via an INMP441 MEMS I2S "
                "microphone (GPIO 4/5/6) with DMA into an ESP32-S3 running a 512-point Hann-windowed Radix-2 FFT to inspect "
                "the 350–620 Hz female wingbeat fundamental and H2/H1 harmonic ratio.\n\n"
                "Engineering Decisions & Constraints:\n"
                "Pairs acoustic screening with 6x 395nm phototropic UV LEDs, dual LM393 IR optical entry gates (GPIO 10/14), "
                "and selective fan relay actuation (GPIO 13) to avoid capturing non-target insects. Currently in lab research phase."
            ),
            "tech_stack_csv": "ESP32-S3, C++, INMP441 I2S DMA, 512-Pt FFT, 395nm UV, LM393 IR, TinyML",
            "repo_url": "https://github.com/Sakib20050413/Bio-Acoustic-Mosquito-AI-Trap",
            "live_url": "",
            "cover_image_url": "/static/img/projects/wingbeat-tinynet-3d.webp",
            "order": 7,
            "featured": True,
            "status": "Research",
            "upvotes": 52,
        },
        {
            "title": "SmartSpend — Personal Expense & Budget Analytics",
            "slug": "smartspend",
            "category": "WEB",
            "summary": "Full-stack Django expense ledger with category ceiling tracking and responsive Chart.js spending visualizations.",
            "description": (
                "Problem & Motivation:\n"
                "Students and freelancers lose visibility into monthly cashflow when expense records are scattered across notes.\n\n"
                "Architecture & Implementation:\n"
                "Built a clean Django financial tracking portal with authenticated ledgers, category budget thresholds, "
                "automated balance rollups, and interactive Chart.js visual breakdowns deployed live on Vercel."
            ),
            "tech_stack_csv": "Python, Django, Chart.js, SQLite, Bootstrap 5",
            "repo_url": "https://github.com/Sakib20050413/smartspend_core",
            "live_url": "https://smartspendcore.vercel.app/",
            "cover_image_url": "/static/img/projects/smartspend.webp",
            "order": 8,
            "featured": False,
            "status": "Completed",
            "upvotes": 23,
        },
        {
            "title": "CoWork API — Multi-Tenant Booking Engine",
            "slug": "cowork-api",
            "category": "WEB",
            "summary": "Containerized FastAPI microservice enforcing multi-tenant isolation, JWT refresh rotation, and conflict-free room bookings.",
            "description": (
                "Problem & Motivation:\n"
                "Shared workspace platforms face double-booking race conditions and cross-tenant data leakage without strict "
                "API-layer scoping.\n\n"
                "Architecture & Implementation:\n"
                "Engineered a Dockerized FastAPI + SQLAlchemy + PostgreSQL REST backend with organization-scoped queries, "
                "role-based access control (RBAC), HS256 JWT token rotation, and automated Pytest suite coverage."
            ),
            "tech_stack_csv": "Python 3.11, FastAPI, SQLAlchemy, PostgreSQL, Docker, JWT, Pytest",
            "repo_url": "https://github.com/Sakib20050413/ICT_Fest_Hackathon_Preliminary",
            "live_url": "",
            "cover_image_url": "",
            "order": 9,
            "featured": False,
            "status": "Completed",
            "upvotes": 21,
        },
        {
            "title": "Library Management System",
            "slug": "library-management-system",
            "category": "WEB",
            "summary": "Relational Django cataloging and circulation system automating borrowing quotas, return dates, and overdue fines.",
            "description": (
                "Problem & Motivation:\n"
                "Manual paper logs and spreadsheets introduce overdue calculation errors and slow book lookups.\n\n"
                "Architecture & Implementation:\n"
                "Built a structured Django circulation portal managing book inventory, member quotas, overdue fine logic, "
                "and indexed catalog search."
            ),
            "tech_stack_csv": "Python, Django, Relational DB, HTML5, CSS3, JavaScript",
            "repo_url": "https://github.com/Sakib20050413/Library-Management-System",
            "live_url": "",
            "cover_image_url": "",
            "order": 10,
            "featured": False,
            "status": "Completed",
            "upvotes": 18,
        },
    ]

    Project.objects.bulk_create([Project(**p_data) for p_data in projects_data])

    # 5. Experience, Leadership & Education Timeline (Synced with LinkedIn)
    Experience.objects.all().delete()
    experiences_data = [
        (
            "Team Leader (Team 03) — Django Internship Program",
            "BAIUST Computer Club (10th Panel)",
            "May 2026 – Present",
            (
                "Leading a 3-member student engineering team architecting production Django web applications "
                "(BAIUST Campus Lost & Found), overseeing PostgreSQL schema design, Git branch workflows, and cloud deploys."
            ),
            "Full-Stack Lead",
            1,
        ),
        (
            "Team Leader — Team BlackBerry (IoT & TinyML Research)",
            "Dept. of CSE, BAIUST (CSE 301 & CSE 326)",
            "2026 – Present",
            (
                "Coordinating dual embedded hardware-software prototypes (StormNet-Nano lightning warning box and "
                "WingBeat-TinyNet 512-pt FFT mosquito trap) on ESP32-S3 microcontrollers with KiCad schematics."
            ),
            "Hardware & Edge AI",
            2,
        ),
        (
            "Volunteer — CSE Spring Fest 2026",
            "BAIUST Computer Club",
            "Jul 2026",
            (
                "Verified LinkedIn volunteering role: contributed to event operations, technical logistics, and "
                "cross-team coordination for BAIUST CSE Spring Fest 2026."
            ),
            "Verified on LinkedIn",
            3,
        ),
        (
            "Internshala Student Partner (ISP)",
            "Internshala",
            "2026 – Present",
            (
                "Selected for university campus student leadership outreach, connecting CSE students with technical "
                "skill workshops and internship opportunities."
            ),
            "Campus Leadership",
            4,
        ),
        (
            "B.Sc. in Computer Science & Engineering (CSE)",
            "Bangladesh Army International University of Science and Technology (BAIUST), Cumilla",
            "Feb 2024 – Feb 2028",
            (
                "Level 3, Term 2 undergraduate (ID: 1119003, 19th Batch). Completed coursework in Web Technologies, "
                "Data Communication, Microprocessors & Embedded Systems, DBMS, Algorithms, OS, and OOP."
            ),
            "Level 3 · Term 2",
            5,
        ),
    ]

    Experience.objects.bulk_create([
        Experience(
            role_title=role,
            organization=org,
            period=period,
            description=desc,
            badge_metric=badge,
            order=ord_num,
            visible=True,
        )
        for role, org, period, desc, badge, ord_num in experiences_data
    ])

    # 6. Verified LinkedIn Certifications & Transparent In-Progress Tracks (ZERO Fake Links!)
    Certificate.objects.all().delete()
    certificates_data = [
        (
            "Certificate of Appreciation — Volunteer (CSE Spring Fest 2026)",
            "BAIUST (Verified on LinkedIn)",
            "Issued Jul 2026",
            "LinkedIn Treasury #949028609",
            "https://www.linkedin.com/in/md-najmus-sakib-rahatul-559a85285/overlay/Certifications/949028609/treasury/?profileId=ACoAAEVkdNUBPvaLr_e0vMEZH9pVOIQ1gMrADeY",
            1,
        ),
        (
            "CS50's Introduction to Programming with Python (CS50P)",
            "HarvardX · Active Course Track",
            "In Progress (2026)",
            "Self-Paced OpenCourseWare",
            "https://cs50.harvard.edu/python/",
            2,
        ),
        (
            "CS50's Introduction to Artificial Intelligence with Python (CS50AI)",
            "HarvardX · Active Course Track",
            "In Progress (2026)",
            "Self-Paced OpenCourseWare",
            "https://cs50.harvard.edu/ai/",
            3,
        ),
        (
            "CS50's Web Programming with Python and JavaScript (CS50W)",
            "HarvardX · Active Course Track",
            "In Progress (2026)",
            "Self-Paced OpenCourseWare",
            "https://cs50.harvard.edu/web/",
            4,
        ),
    ]

    Certificate.objects.bulk_create([
        Certificate(
            title=title,
            issuer=issuer,
            issue_date=issue_date,
            credential_id=cred_id,
            credential_url=cred_url,
            order=ord_num,
            visible=True,
        )
        for title, issuer, issue_date, cred_id, cred_url, ord_num in certificates_data
    ])


class Command(BaseCommand):
    help = "Seeds the database with Sakib's canonical, 100% verified portfolio content."

    def handle(self, *args, **options):
        run_canonical_seed()
        self.stdout.write(self.style.SUCCESS("Canonical portfolio content seeded successfully!"))
