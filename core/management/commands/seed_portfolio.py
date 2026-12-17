from django.core.management.base import BaseCommand
from core.models import (
    About,
    Certificate,
    Experience,
    Project,
    SiteSettings,
    Skill,
    SkillGroup,
)


def run_canonical_seed():
    """Populate portfolio records for initial setup or content sync."""
    settings_defaults = {
        "site_name": "sakib.dev",
        "full_name": "Md Najmus Sakib Rahatul",
        "role_title": "Aspiring AI Engineer · Full-Stack Developer",
        "tagline": (
            "Building Next.js & Django web applications, ESP32-S3 embedded signal-processing "
            "hardware, and automated 3D/video pipelines."
        ),
        "hero_photo_url": "/static/img/brand/sakib-portrait.webp",
        "resume_url": "/cv/",
        "primary_email": "md.najmus.sakib.rahatul.2005@gmail.com",
        "secondary_email": "mdnajmussakib2003@gmail.com",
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
        "seo_title": "Md Najmus Sakib Rahatul — Aspiring AI Engineer & Full-Stack Developer",
        "seo_description": (
            "Portfolio of Md Najmus Sakib Rahatul (BAIUST CSE): Full-Stack Next.js 16 & Django 5 "
            "web applications, ESP32-S3 embedded DSP hardware, and automated 3D/video engineering."
        ),
        "theme_toggle_enabled": True,
        "show_exploring_section": True,
        "exploring_title": "Applied AI & Edge Systems",
        "exploring_text": (
            "Working on applied AI fundamentals with Python ML tooling, real-time embedded signal "
            "processing (512-point FFT and esp-dl on ESP32-S3), and full-stack software architecture."
        ),
    }
    SiteSettings.objects.update_or_create(id=1, defaults=settings_defaults)

    about_defaults = {
        "headline": "Shipping full-stack web products, applied AI workflows, and embedded edge systems.",
        "bio_paragraph_1": (
            "I build software end to end, from database schema and API design to live cloud deployment. "
            "Most of my web work runs on Next.js 16, TypeScript, Django 5, FastAPI, and PostgreSQL, "
            "alongside real-time ESP32-S3 hardware prototypes."
        ),
        "bio_paragraph_2": (
            "Outside web and embedded builds, I write automated 2D/3D video pipelines with Blender Python, "
            "Skia, and GPU NVENC while digging deeper into PyTorch and RAG systems. Open to remote software "
            "roles, technical internships, and freelance engineering work."
        ),
        "education": "B.Sc. in CSE · BAIUST, Cumilla (Level 3, Term 2 · Feb 2024 – Feb 2028)",
        "location": "Cumilla / Dhaka, Bangladesh (UTC+6)",
        "availability": "Open to Part-Time Remote Roles (Evening/Night UTC+6), Internships & Freelance",
    }
    About.objects.update_or_create(id=1, defaults=about_defaults)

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
            "AI / ML & 3D Media Automation",
            4,
            [
                ("Three.js & WebGL", "Used in projects", 1),
                ("GSAP & Lenis Motion", "Used in projects", 2),
                ("Blender 5.3 Python (bpy)", "Used in projects", 3),
                ("Skia 2D & FFmpeg NVENC", "Used in projects", 4),
                ("faster-whisper & TTS Audio", "Used in projects", 5),
                ("NumPy & Pandas", "Used in projects", 6),
                ("PyTorch Fundamentals", "Learning", 7),
                ("LLM API & Tool Integration", "Used in projects", 8),
                ("RAG & Vector Search", "Learning", 9),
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

    Project.objects.all().delete()
    projects_data = [
        {
            "title": "BakiBoi (বাকিবই) — AI & HMAC-SHA256 SME Ledger",
            "slug": "bakiboi-dokanlens-ai",
            "category": "WEB",
            "summary": "Zero-typing FinTech ledger for Bangladeshi Mudir Dokans: Gemini MRP/Bangla voice billing, two-party QR HMAC-SHA256 chain, Trust Score, and CMSME bank PDF.",
            "description": (
                "Problem:\n"
                "Millions of neighborhood Mudir Dokans in Bangladesh track credit on paper baki khatas. Rush-hour typing fails, "
                "one-sided records trigger customer disputes, fake bKash/Nagad SMS scams hurt micro-merchants, and informal books block CMSME financing.\n\n"
                "Role & Architecture:\n"
                "Team Leader for Team Avengers (BCC-34, 4-member team) at GDG DevFest Sonargaon 2026 Hackathon (46 teams, BAIUST). "
                "Architected on Next.js 16 (App Router, TypeScript), React 19, Tailwind CSS v4, Google Gemini 2.5 Flash, "
                "Supabase PostgreSQL (BIGINT integer paisa + atomic SECURITY DEFINER RPCs), and Vercel HTTPS.\n\n"
                "Implementation Details:\n"
                "Shipped MRP packet photo scan and 16 kHz Bangla voice billing, live two-party QR customer confirmation sealing a "
                "server-authenticated HMAC-SHA256 hash chain with tamper verification, Web Crypto AES-256-GCM encrypted vault backup, "
                "a deterministic 0–100 Trust Score & due-recovery engine, simulated bKash/Nagad proof screening, and anonymized A4 CMSME bank PDFs (22 Vitest tests passing)."
            ),
            "tech_stack_csv": "Next.js 16, TypeScript, Gemini 2.5 Flash, Supabase PostgreSQL, HMAC-SHA256, AES-256-GCM, Tailwind v4, Vitest",
            "repo_url": "https://github.com/Sakib20050413/bakiboi",
            "live_url": "https://bakiboi.vercel.app/",
            "cover_image_url": "/static/img/projects/bakiboi.webp",
            "order": 1,
            "featured": True,
            "status": "Completed",
            "upvotes": 56,
        },
        {
            "title": "Aloron Shop — Full-Stack E-Commerce Platform",
            "slug": "aloron-shop",
            "category": "WEB",
            "summary": "Bengali-first gadget e-commerce store built with Next.js 16, Prisma, Supabase PostgreSQL, and automated checkout tests.",
            "description": (
                "Problem:\n"
                "Many local sellers in Bangladesh manage orders through manual Messenger threads, leading to slow replies, "
                "stock mismatches, and dropped mobile carts.\n\n"
                "Architecture:\n"
                "Built with Next.js 16 App Router, TypeScript, Tailwind CSS, Framer Motion, Prisma ORM, "
                "and Supabase PostgreSQL with NextAuth v5 JWT/Google sign-in deployed on Vercel.\n\n"
                "Implementation Details:\n"
                "Added debounced catalog search, variant pricing, persistent cart state, bKash and COD checkout "
                "validation, WhatsApp support handoff, and Node/TSX tests covering checkout and security flows."
            ),
            "tech_stack_csv": "Next.js 16, TypeScript, Prisma ORM, Supabase PostgreSQL, NextAuth v5, Tailwind CSS",
            "repo_url": "https://github.com/Sakib20050413/aloron-shop",
            "live_url": "https://aloron-shop.vercel.app/",
            "cover_image_url": "/static/img/projects/aloron-shop.webp",
            "order": 2,
            "featured": True,
            "status": "Completed",
            "upvotes": 48,
        },
        {
            "title": "CodeQuest BD — Interactive Coding & 2D/3D Game LMS",
            "slug": "codequest-bd",
            "category": "WEB",
            "summary": "Interactive programming learning platform pairing multi-language code execution with 2D/3D rover challenges.",
            "description": (
                "Problem:\n"
                "Beginners learning loops, conditionals, and data structures often lose interest working only in "
                "text terminals without visual feedback.\n\n"
                "Architecture:\n"
                "Built with Django 5, HTML5 Canvas, Three.js, Tailwind CSS, and sandboxed compiler APIs "
                "(Judge0 / Piston), with AST-checked challenges and QR-verifiable completion certificates.\n\n"
                "Implementation Details:\n"
                "Separated client-side 60fps simulation rendering from remote code execution across Python, C, "
                "C++, JavaScript, and web tracks, along with an instructor CRUD dashboard."
            ),
            "tech_stack_csv": "Django 5, Python, Three.js, HTML5 Canvas, Tailwind CSS, Piston API",
            "repo_url": "https://github.com/Sakib20050413/codequest-bd",
            "live_url": "https://codequest-bd.vercel.app/",
            "cover_image_url": "/static/img/projects/codequest-bd.webp",
            "order": 3,
            "featured": True,
            "status": "Completed",
            "upvotes": 39,
        },
        {
            "title": "BAIUST Campus Lost & Found",
            "slug": "campus-lost-and-found",
            "category": "WEB",
            "summary": "University item recovery portal with student verification and a 4-factor weighted matching engine across 14 campus zones.",
            "description": (
                "Problem:\n"
                "Scattered posts in campus Facebook groups left lost ID cards, calculators, and lab equipment "
                "hard to match across 14 BAIUST zones.\n\n"
                "Role & Architecture:\n"
                "Team Leader for a 3-member student group in the BAIUST Computer Club Django Program. Built on "
                "Django 5 MVT, Supabase PostgreSQL (with SQLite fallback), WhiteNoise, and Bootstrap 5.\n\n"
                "Implementation Details:\n"
                "Wrote a 0–100% matching score weighting item category (30%), campus zone (25%), date proximity "
                "(15%), and keyword overlap (30%), alongside custody checks and private claim handoffs."
            ),
            "tech_stack_csv": "Python, Django 5, PostgreSQL, Supabase, WhiteNoise, JavaScript",
            "repo_url": "https://github.com/Sakib20050413/baiust-campus-lost-and-found",
            "live_url": "https://baiust-campus-lost-and-found.vercel.app/",
            "cover_image_url": "/static/img/projects/campus-lost-found.webp",
            "order": 4,
            "featured": True,
            "status": "Completed",
            "upvotes": 44,
        },
        {
            "title": "Automated AI Video & 3D Motion Pipeline",
            "slug": "ai-video-3d-motion-pipeline",
            "category": "VIDEO_3D",
            "summary": "Python, Blender 5.3, Skia & NVENC render pipeline producing loudness-normalized 1080p videos.",
            "description": (
                "Problem:\n"
                "Manual short-form and explainer video editing creates a major bottleneck when maintaining regular "
                "publishing schedules.\n\n"
                "Architecture:\n"
                "Local Python and Node.js render orchestrator combining headless Blender 5.3 Eevee/Cycles scenes, "
                "Skia 2D motion graphics, faster-whisper word-level caption timing, and GTX 1060 h264_nvenc encoding.\n\n"
                "Implementation Details:\n"
                "Added BT.709 color checks, -14/-16 LUFS audio mastering with background ducking, automated "
                "black-frame/visual checks, and YouTube/Facebook Graph API upload scripts."
            ),
            "tech_stack_csv": "Python, Blender 5.3, Skia 2D, FFmpeg h264_nvenc, faster-whisper, Node.js",
            "repo_url": "https://github.com/Sakib20050413",
            "live_url": "https://www.youtube.com/@VaultAndSignal",
            "cover_image_url": "/static/img/projects/ai-video-pipeline.webp",
            "order": 5,
            "featured": True,
            "status": "Completed",
            "upvotes": 34,
        },
        {
            "title": "StormNet-Nano — IoT Rural Lightning Early Warning Box",
            "slug": "iot-rural-lightning-early-warning",
            "category": "EMBEDDED",
            "summary": "Off-grid ESP32-S3 telemetry station combining AS3935 RF strike sensing, optical/pressure drops, SIM800L GSM SMS & Bangla voice alerts.",
            "description": (
                "Problem:\n"
                "Sudden cloud-to-ground lightning strikes pose serious danger to farmers working in open fields "
                "across rural Bangladesh without localized warnings.\n\n"
                "Role & Hardware Architecture:\n"
                "Team Leader under Supervisor Arifur Rahaman. Built around an ESP32-S3 N16R8 fusing I2C sensors "
                "(BH1750 light level, MLX90614 sky IR, BMP280 pressure, AHT20, SH1106 OLED) with an AS3935 RF "
                "lightning detector (IRQ GPIO 4), MAX98357A I2S 3W Bangla voice alert, and SIM800L GSM SMS uplink.\n\n"
                "Constraints & Current Status:\n"
                "Uses dual LM2596S buck rails (5.00V logic + 4.10V high-current GSM burst), KiCad schematics, "
                "and esp-dl 4-class risk fusion currently in prototype testing."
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
            "summary": "Target-selective ESP32-S3 smart trap running a 512-point Hann-windowed Radix-2 FFT via I2S DMA to isolate mosquito wingbeats.",
            "description": (
                "Problem:\n"
                "Broad-spectrum chemical pesticides harm pollinators and accelerate insecticide resistance in "
                "residential and farming areas.\n\n"
                "Role & Hardware Architecture:\n"
                "Team Leader under Supervisor Md. Fahim Kabir Chowdhury. Samples 16 kHz audio from an INMP441 MEMS "
                "I2S mic (GPIO 4/5/6) via DMA into an ESP32-S3 executing a 512-point Hann-windowed Radix-2 FFT to "
                "measure the 350–620 Hz female wingbeat fundamental and H2/H1 harmonic ratio.\n\n"
                "Constraints & Current Status:\n"
                "Combines acoustic screening with 6x 395nm UV LEDs, dual LM393 IR optical entry gates (GPIO 10/14), "
                "and selective fan relay control (GPIO 13) to avoid trapping non-target insects. Currently in lab testing."
            ),
            "tech_stack_csv": "ESP32-S3, C++, INMP441 I2S DMA, 512-Pt FFT, 395nm UV, LM393 IR, TinyML",
            "repo_url": "https://github.com/Sakib20050413/Bio-Acoustic-Mosquito-AI-Trap",
            "live_url": "https://mlpipeline-henna.vercel.app/",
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
            "summary": "Django expense ledger with monthly category budgets and interactive Chart.js spending breakdowns.",
            "description": (
                "Problem:\n"
                "Students and freelancers often lose track of monthly spending when expenses stay scattered across notes.\n\n"
                "Implementation:\n"
                "Built a Django budget tracker with authenticated ledgers, category limits, automated balance rollups, "
                "and Chart.js breakdowns deployed on Vercel."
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
            "summary": "Containerized FastAPI service with multi-tenant isolation, JWT refresh rotation, and conflict-free room bookings.",
            "description": (
                "Problem:\n"
                "Shared workspace platforms face double-booking race conditions and cross-tenant data leaks without "
                "strict query scoping at the API layer.\n\n"
                "Implementation:\n"
                "Built a Dockerized FastAPI + SQLAlchemy + PostgreSQL REST backend with organization-scoped queries, "
                "role-based access control (RBAC), HS256 JWT token rotation, and Pytest integration tests."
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
            "summary": "Relational Django cataloging and circulation portal managing borrowing quotas, return dates, and overdue fines.",
            "description": (
                "Problem:\n"
                "Paper logs and manual spreadsheets make book searches slow and introduce overdue fine errors.\n\n"
                "Implementation:\n"
                "Built a Django circulation system handling book inventory, member quotas, overdue fine calculations, "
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

    Experience.objects.all().delete()
    experiences_data = [
        (
            "Team Leader — Team Avengers (BCC-34), GDG DevFest 2026 Hackathon",
            "GDG Sonargaon × BAIUST Computer Club",
            "Dec 2026",
            (
                "Led a 4-member CSE team competing among 46 teams to architect, build, and deploy BakiBoi (DokanLens AI) — "
                "a Next.js 16 + Gemini 2.5 Flash + Supabase FinTech ledger with two-party QR HMAC-SHA256 verification and AES-256-GCM vault backup."
            ),
            "Team Lead · 46 Teams",
            1,
        ),
        (
            "Team Leader (Team 03) — Django Internship Program",
            "BAIUST Computer Club (10th Panel)",
            "May 2026 – Present",
            (
                "Leading a 3-member student team building the BAIUST Campus Lost & Found Django web app, "
                "covering PostgreSQL schema design, Git branch workflows, and cloud deployments."
            ),
            "Full-Stack Lead",
            2,
        ),
        (
            "Team Leader — Team BlackBerry (IoT & TinyML Research)",
            "BAIUST Hardware & Edge AI Research Team",
            "2026 – Present",
            (
                "Coordinating two embedded hardware-software prototypes (StormNet-Nano lightning warning box and "
                "WingBeat-TinyNet 512-pt FFT mosquito trap) on ESP32-S3 microcontrollers with KiCad schematics."
            ),
            "Hardware & Edge AI",
            3,
        ),
        (
            "Volunteer — CSE Spring Fest 2026",
            "BAIUST Computer Club",
            "Jul 2026",
            (
                "Supported event operations, technical logistics, and coordination during BAIUST CSE Spring Fest 2026."
            ),
            "Event Volunteer",
            4,
        ),
        (
            "Internshala Student Partner (ISP)",
            "Internshala",
            "2026 – Present",
            (
                "Campus student outreach representative sharing technical workshops and internship listings with CSE peers."
            ),
            "Campus Leadership",
            5,
        ),
        (
            "B.Sc. in Computer Science & Engineering (CSE)",
            "Bangladesh Army International University of Science and Technology (BAIUST), Cumilla",
            "Feb 2024 – Feb 2028",
            (
                "Level 3, Term 2 undergraduate (ID: 1119003, 19th Batch). Coursework includes Web Technologies, "
                "Data Communication, Microprocessors & Embedded Systems, DBMS, Algorithms, OS, and OOP."
            ),
            "Level 3 · Term 2",
            6,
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

    Certificate.objects.all().delete()
    certificates_data = [
        (
            "Certificate of Appreciation — Volunteer (CSE Spring Fest 2026)",
            "BAIUST",
            "Issued Jul 2026",
            "LinkedIn Treasury #949028609",
            "https://www.linkedin.com/in/md-najmus-sakib-rahatul-559a85285/overlay/Certifications/949028609/treasury/?profileId=ACoAAEVkdNUBPvaLr_e0vMEZH9pVOIQ1gMrADeY",
            1,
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
    help = "Seed portfolio settings, skills, projects, timeline, and certificates."

    def handle(self, *args, **options):
        run_canonical_seed()
        self.stdout.write(self.style.SUCCESS("Portfolio data seeded."))
