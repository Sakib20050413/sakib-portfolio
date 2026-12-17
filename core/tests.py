import json
from django.conf import settings
from django.core.management import call_command
from django.test import Client, TestCase
from django.urls import reverse
from core.models import ContactMessage, Project, Skill, SkillGroup


class PortfolioCoreTests(TestCase):
    def setUp(self):
        self.client = Client()
        call_command("seed_portfolio")

    def test_homepage_loads_successfully(self):
        response = self.client.get(reverse("home"))
        self.assertEqual(response.status_code, 200)
        self.assertContains(response, "Md Najmus Sakib Rahatul")
        self.assertContains(response, "BakiBoi")
        self.assertContains(response, "BAIUST Campus Lost")
        self.assertContains(response, "Bio-Acoustic Mosquito Vector Trap")

    def test_standard_admin_returns_404(self):
        response = self.client.get("/admin/")
        self.assertEqual(response.status_code, 404)

        response_sub = self.client.get("/admin/login/")
        self.assertEqual(response_sub.status_code, 404)

    def test_secret_admin_url_is_accessible(self):
        admin_slug = getattr(settings, "ADMIN_URL", "studio-7f3k").strip("/")
        response = self.client.get(f"/{admin_slug}/login/")
        self.assertEqual(response.status_code, 200)

    def test_printable_cv_loads(self):
        response = self.client.get(reverse("printable_cv"))
        self.assertEqual(response.status_code, 200)
        self.assertContains(response, "Md Najmus Sakib Rahatul")
        self.assertContains(response, "BakiBoi")
        self.assertContains(response, "87.08%")
        self.assertContains(response, "mlpipeline-henna.vercel.app")
        self.assertContains(response, "CoWork API")
        self.assertContains(response, "UTC+6")

    def test_robots_and_sitemap(self):
        admin_slug = getattr(settings, "ADMIN_URL", "studio-7f3k").strip("/")
        robots = self.client.get("/robots.txt")
        self.assertEqual(robots.status_code, 200)
        self.assertContains(robots, "Disallow: /admin/")
        self.assertNotContains(robots, admin_slug)

        sitemap = self.client.get("/sitemap.xml")
        self.assertEqual(sitemap.status_code, 200)
        self.assertContains(sitemap, "<urlset")
        self.assertContains(sitemap, "/cv/")

    def test_section_redirects_match_anchors(self):
        expected = {
            "/about/": "/#about",
            "/projects/": "/#work",
            "/skills/": "/#techstack",
            "/experience/": "/#career",
            "/contact/": "/#contact",
        }
        for src, dst in expected.items():
            res = self.client.get(src)
            self.assertEqual(res.status_code, 302, src)
            self.assertEqual(res["Location"], dst, src)

    def test_hidden_skills_excluded_everywhere(self):
        grp = SkillGroup.objects.first()
        hidden = Skill.objects.create(
            group=grp,
            name="InternalHiddenSkillXYZ",
            level_label="Learning",
            order=99,
            visible=False,
        )
        for url in (reverse("home"), reverse("printable_cv"), reverse("api_profile_json")):
            res = self.client.get(url)
            self.assertEqual(res.status_code, 200)
            self.assertNotContains(res, hidden.name)

    def test_api_profile_json(self):
        response = self.client.get(reverse("api_profile_json"))
        self.assertEqual(response.status_code, 200)
        data = json.loads(response.content.decode("utf-8"))
        self.assertEqual(data["name"], "Md Najmus Sakib Rahatul")
        self.assertIn("skill_groups", data)
        self.assertIn("projects", data)
        self.assertGreater(len(data["projects"]), 0)

    def test_contact_form_submission_success(self):
        initial_count = ContactMessage.objects.count()
        payload = {
            "name": "Jane Recruiter",
            "email": "jane@techcorp.com",
            "message": "We would love to discuss an AI/ML engineering opportunity with you.",
        }
        response = self.client.post(
            reverse("api_contact_submit"),
            data=json.dumps(payload),
            content_type="application/json",
        )
        self.assertEqual(response.status_code, 200)
        self.assertTrue(response.json()["ok"])
        self.assertEqual(ContactMessage.objects.count(), initial_count + 1)
        msg = ContactMessage.objects.first()
        self.assertEqual(msg.name, "Jane Recruiter")
        self.assertEqual(msg.email, "jane@techcorp.com")

    def test_contact_form_validation_and_hardening(self):
        # Non-object JSON should return 400 rather than 500
        res_list = self.client.post(
            reverse("api_contact_submit"),
            data=json.dumps(["not", "an", "object"]),
            content_type="application/json",
        )
        self.assertEqual(res_list.status_code, 400)

        # Too-short message rejected
        res_short = self.client.post(
            reverse("api_contact_submit"),
            data=json.dumps({"name": "Test", "email": "a@b.com", "message": "hi"}),
            content_type="application/json",
        )
        self.assertEqual(res_short.status_code, 400)

        # Header injection newlines sanitized from name
        res_crlf = self.client.post(
            reverse("api_contact_submit"),
            data=json.dumps({
                "name": "Jane\r\nBcc: evil@example.com",
                "email": "jane2@techcorp.com",
                "message": "Checking header sanitization works properly.",
            }),
            content_type="application/json",
        )
        self.assertEqual(res_crlf.status_code, 200)
        msg = ContactMessage.objects.first()
        self.assertNotIn("\r", msg.name)
        self.assertNotIn("\n", msg.name)

    def test_contact_form_honeypot_absorbs_bot_without_saving(self):
        initial_count = ContactMessage.objects.count()
        payload = {
            "name": "Spam Bot",
            "email": "bot@spam.com",
            "message": "Buy cheap crypto",
            "company_hp": "Spam Company Inc",
        }
        response = self.client.post(
            reverse("api_contact_submit"),
            data=json.dumps(payload),
            content_type="application/json",
        )
        self.assertEqual(response.status_code, 200)
        self.assertTrue(response.json()["ok"])
        self.assertEqual(ContactMessage.objects.count(), initial_count)

    def test_project_upvote_api_and_session_dedup(self):
        project = Project.objects.first()
        initial_upvotes = project.upvotes
        url = reverse("api_upvote_project", kwargs={"pk": project.pk})

        first = self.client.post(url)
        self.assertEqual(first.status_code, 200)
        self.assertEqual(first.json()["upvotes"], initial_upvotes + 1)
        self.assertFalse(first.json()["already_upvoted"])

        # Duplicate click from same session does not double-increment
        second = self.client.post(url)
        self.assertEqual(second.status_code, 200)
        self.assertEqual(second.json()["upvotes"], initial_upvotes + 1)
        self.assertTrue(second.json()["already_upvoted"])

        project.refresh_from_db()
        self.assertEqual(project.upvotes, initial_upvotes + 1)

    def test_privacy_and_terms_pages_accessible_directly(self):
        for url in ("/privacy/", "/privacy", "/terms/", "/terms"):
            res = self.client.get(url)
            self.assertEqual(res.status_code, 200, url)
        priv = self.client.get("/privacy/")
        self.assertContains(priv, "AutoShorts Studio")
        self.assertContains(priv, "1124076067059902")
        home = self.client.get(reverse("home"))
        self.assertContains(home, "/privacy/")
        self.assertContains(home, "/terms/")
