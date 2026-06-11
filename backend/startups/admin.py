from django.contrib import admin

from .models import StartupConcept, StartupWatchlist


@admin.register(StartupConcept)
class StartupConceptAdmin(admin.ModelAdmin):
    list_display = [
        "name",
        "founder",
        "category",
        "location",
        "risk_level",
        "feasibility_score",
        "is_published",
        "created_at",
    ]
    list_filter = ["category", "risk_level", "is_published", "stage"]
    search_fields = ["name", "founder__email", "problem", "solution"]
    readonly_fields = ["created_at", "updated_at"]


@admin.register(StartupWatchlist)
class StartupWatchlistAdmin(admin.ModelAdmin):
    list_display = ["investor", "startup", "created_at"]
    search_fields = ["investor__email", "startup__name"]
