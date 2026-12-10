import json
import os
from django.conf import settings
from django.core.exceptions import ValidationError
from django.core.mail import send_mail
from django.core.validators import validate_email
from django.db.models import F, Prefetch
from django.http import HttpResponse, JsonResponse
from django.shortcuts import get_object_or_404, render
from django.utils import timezone
from django.views.decorators.http import require_POST
from .management.commands.seed_portfolio import run_canonical_seed
from .models import (
    About,
    Certificate,
    ContactMessage,
    Experience,
    Project,
    SiteSettings,
    Skill,
    SkillGroup,
)

MAX_CONTACT_BODY_BYTES = 16384


def _visible_skill_groups():
    return (
        SkillGroup.objects.filter(visible=True)
        .prefetch_related(
            Prefetch(
                "skills",
                queryset=Skill.objects.filter(visible=True).order_by("order", "id"),
            )
        )
        .order_by("order", "id")
    )


def get_or_seed_canonical_data():
    if not SiteSettings.objects.exists() or not Project.objects.exists():
        run_canonical_seed()
    return SiteSettings.objects.first(), About.objects.first()


def home_view(request):
    site_settings, about = get_or_seed_canonical_data()
    context = {
        "settings": site_settings,
        "about": about,
        "skill_groups": _visible_skill_groups(),
        "projects": Project.objects.filter(visible=True).order_by("order", "id"),
        "experiences": Experience.objects.filter(visible=True).order_by("order", "id"),
        "certificates": Certificate.objects.filter(visible=True).order_by("order", "id"),
        "google_site_verification": os.environ.get("GOOGLE_SITE_VERIFICATION", "").strip(),
    }
    return render(request, "core/index.html", context)


def printable_cv_view(request):
    site_settings, about = get_or_seed_canonical_data()
    context = {
        "settings": site_settings,
        "about": about,
        "skill_groups": _visible_skill_groups(),
        "projects": Project.objects.filter(visible=True).order_by("order", "id"),
        "experiences": Experience.objects.filter(visible=True).order_by("order", "id"),
        "certificates": Certificate.objects.filter(visible=True).order_by("order", "id"),
    }
    return render(request, "core/cv.html", context)


def privacy_policy_view(request):
    site_settings, _ = get_or_seed_canonical_data()
    return render(
        request,
        "core/privacy.html",
        {
            "settings": site_settings,
            "last_updated": "December 10, 2026",
            "meta_app_id": "1124076067059902",
        },
    )


def terms_of_service_view(request):
    site_settings, _ = get_or_seed_canonical_data()
    return render(
        request,
        "core/terms.html",
        {
            "settings": site_settings,
            "last_updated": "December 10, 2026",
        },
    )


def robots_txt_view(request):
    admin_slug = getattr(settings, "ADMIN_URL", "studio-7f3k").strip("/")
    lines = [
        "User-agent: *",
        "Allow: /",
        "Disallow: /admin/",
        f"Disallow: /{admin_slug}/",
        "",
        "Sitemap: https://sakib-portfolio-green.vercel.app/sitemap.xml",
    ]
    return HttpResponse("\n".join(lines) + "\n", content_type="text/plain; charset=utf-8")


def sitemap_xml_view(request):
    base = "https://sakib-portfolio-green.vercel.app"
    urls = [
        ("/", "weekly", "1.0"),
        ("/cv/", "monthly", "0.8"),
        ("/privacy/", "yearly", "0.3"),
        ("/terms/", "yearly", "0.3"),
    ]
    entries = []
    for path_str, freq, prio in urls:
        entries.append(
            f"  <url>\n"
            f"    <loc>{base}{path_str}</loc>\n"
            f"    <changefreq>{freq}</changefreq>\n"
            f"    <priority>{prio}</priority>\n"
            f"  </url>"
        )
    xml = (
        '<?xml version="1.0" encoding="UTF-8"?>\n'
        '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
        + "\n".join(entries)
        + "\n</urlset>\n"
    )
    return HttpResponse(xml, content_type="application/xml; charset=utf-8")


def api_profile_json(request):
    site_settings, about = get_or_seed_canonical_data()

    skill_groups = [
        {
            "group": g.name,
            "skills": [
                {"name": s.name, "level": s.level_label}
                for s in g.skills.all()
            ],
        }
        for g in _visible_skill_groups()
    ]

    projects = [
        {
            "title": p.title,
            "category": p.category,
            "summary": p.summary,
            "description": p.description,
            "tech_stack": p.tech_tags(),
            "repo_url": p.repo_url,
            "live_url": p.live_url,
            "status": p.status,
            "upvotes": p.upvotes,
        }
        for p in Project.objects.filter(visible=True).order_by("order", "id")
    ]

    data = {
        "name": site_settings.full_name if site_settings else "Md Najmus Sakib Rahatul",
        "role": site_settings.role_title if site_settings else "Aspiring AI Engineer",
        "location": about.location if about else "Cumilla / Dhaka, Bangladesh",
        "bio": about.bio_paragraph_1 if about else "",
        "contact": {
            "email": site_settings.primary_email if site_settings else "",
            "whatsapp": site_settings.whatsapp_number if site_settings else "",
            "github": site_settings.github_url if site_settings else "",
            "linkedin": site_settings.linkedin_url if site_settings else "",
            "twitter": site_settings.twitter_url if site_settings else "",
            "facebook": site_settings.facebook_url if site_settings else "",
            "instagram": site_settings.instagram_url if site_settings else "",
            "leetcode": site_settings.leetcode_url if site_settings else "",
            "youtube": site_settings.youtube_url if site_settings else "",
            "kaggle": site_settings.kaggle_url if site_settings else "",
            "upwork": site_settings.upwork_url if site_settings else "",
            "fiverr": site_settings.fiverr_url if site_settings else "",
        },
        "certificates": [
            {
                "title": c.title,
                "issuer": c.issuer,
                "issue_date": c.issue_date,
                "credential_id": c.credential_id,
                "credential_url": c.credential_url,
            }
            for c in Certificate.objects.filter(visible=True).order_by("order", "id")
        ],
        "skill_groups": skill_groups,
        "projects": projects,
        "synced_at": timezone.now().isoformat(),
    }
    return JsonResponse(data, safe=False, json_dumps_params={"indent": 2})


@require_POST
def api_contact_submit(request):
    if len(request.body) > MAX_CONTACT_BODY_BYTES:
        return JsonResponse({"ok": False, "error": "Request payload is too large."}, status=400)

    if request.content_type == "application/json":
        try:
            data = json.loads(request.body.decode("utf-8"))
        except Exception:
            return JsonResponse({"ok": False, "error": "Invalid JSON payload."}, status=400)
        if not isinstance(data, dict):
            return JsonResponse({"ok": False, "error": "Invalid JSON object."}, status=400)
    else:
        data = request.POST

    def _clean_text(key):
        val = data.get(key, "")
        return str(val).strip() if val is not None else ""

    honeypot = (
        _clean_text("company_hp")
        or _clean_text("website_hp")
        or _clean_text("hp_field")
    )
    if honeypot:
        return JsonResponse({"ok": True, "message": "Thank you. Your message has been received."})

    # Strip CR/LF from header-bound fields
    name = _clean_text("name").replace("\r", " ").replace("\n", " ")
    email = _clean_text("email").replace("\r", "").replace("\n", "")
    message = _clean_text("message")

    if not name or not email or not message:
        return JsonResponse(
            {"ok": False, "error": "Please provide your name, email, and message."},
            status=400,
        )

    if len(name) > 120:
        return JsonResponse({"ok": False, "error": "Name must be 120 characters or fewer."}, status=400)

    if len(email) > 254:
        return JsonResponse({"ok": False, "error": "Email address is too long."}, status=400)

    if len(message) < 5 or len(message) > 4000:
        return JsonResponse(
            {"ok": False, "error": "Message must be between 5 and 4000 characters."},
            status=400,
        )

    try:
        validate_email(email)
    except ValidationError:
        return JsonResponse({"ok": False, "error": "Please enter a valid email address."}, status=400)

    last_sent = request.session.get("last_contact_sent")
    now_ts = timezone.now().timestamp()
    if last_sent and (now_ts - last_sent) < 30:
        return JsonResponse(
            {"ok": False, "error": "Please wait a moment before sending another message."},
            status=429,
        )

    ContactMessage.objects.create(name=name, email=email, message=message)
    request.session["last_contact_sent"] = now_ts

    site_settings = SiteSettings.objects.first()
    recipient_email = site_settings.primary_email if site_settings else settings.DEFAULT_FROM_EMAIL
    try:
        send_mail(
            subject=f"[Portfolio Contact] Message from {name}",
            message=f"Name: {name}\nEmail: {email}\n\nMessage:\n{message}",
            from_email=settings.DEFAULT_FROM_EMAIL,
            recipient_list=[recipient_email],
            fail_silently=True,
        )
    except Exception:
        pass

    return JsonResponse({"ok": True, "message": "Thank you. Your message has been received."})


@require_POST
def api_upvote_project(request, pk):
    project = get_object_or_404(Project, pk=pk, visible=True)
    upvoted = list(request.session.get("upvoted_projects", []))
    if project.pk in upvoted:
        return JsonResponse({"ok": True, "upvotes": project.upvotes, "already_upvoted": True})

    Project.objects.filter(pk=project.pk).update(upvotes=F("upvotes") + 1)
    project.refresh_from_db(fields=["upvotes"])
    upvoted.append(project.pk)
    request.session["upvoted_projects"] = upvoted
    return JsonResponse({"ok": True, "upvotes": project.upvotes, "already_upvoted": False})
