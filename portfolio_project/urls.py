from django.conf import settings
from django.conf.urls.static import static
from django.contrib import admin
from django.http import Http404
from django.urls import path
from django.views.generic import RedirectView
from core import views

admin_slug = getattr(settings, "ADMIN_URL", "studio-7f3k").strip("/")


def blocked_admin_view(request, *args, **kwargs):
    raise Http404("Not found.")


urlpatterns = [
    path("admin/", blocked_admin_view),
    path("admin/<path:subpath>", blocked_admin_view),
    path(f"{admin_slug}/", admin.site.urls),

    path("", views.home_view, name="home"),
    path("cv/", views.printable_cv_view, name="printable_cv"),
    path("privacy/", views.privacy_policy_view, name="privacy"),
    path("privacy", views.privacy_policy_view),
    path("terms/", views.terms_of_service_view, name="terms"),
    path("terms", views.terms_of_service_view),
    path("robots.txt", views.robots_txt_view, name="robots_txt"),
    path("sitemap.xml", views.sitemap_xml_view, name="sitemap_xml"),

    # Section redirects
    path("about/", RedirectView.as_view(url="/#about", permanent=False)),
    path("projects/", RedirectView.as_view(url="/#work", permanent=False)),
    path("work/", RedirectView.as_view(url="/#work", permanent=False)),
    path("skills/", RedirectView.as_view(url="/#techstack", permanent=False)),
    path("hardware/", RedirectView.as_view(url="/#whatido", permanent=False)),
    path("experience/", RedirectView.as_view(url="/#career", permanent=False)),
    path("timeline/", RedirectView.as_view(url="/#career", permanent=False)),
    path("contact/", RedirectView.as_view(url="/#contact", permanent=False)),

    # Public APIs
    path("api/profile.json", views.api_profile_json, name="api_profile_json"),
    path("api/contact/", views.api_contact_submit, name="api_contact_submit"),
    path("api/projects/<int:pk>/upvote/", views.api_upvote_project, name="api_upvote_project"),
]

if settings.DEBUG:
    urlpatterns += static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)
