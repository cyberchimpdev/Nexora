from django.contrib import admin
from django.urls import include, path

from .views import HealthCheckView

urlpatterns = [
    path("admin/", admin.site.urls),
    path("api/health/", HealthCheckView.as_view()),
    path("api/accounts/", include("accounts.urls")),
    path("api/entrepreneurs/", include("entrepreneurs.urls")),
    path("api/investors/", include("investors.urls")),
    path("api/", include("startups.urls")),
    path("api/", include("chat.urls")),
    path("api/ai/", include("ai_agent.urls")),
]
