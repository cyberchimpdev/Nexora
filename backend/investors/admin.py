from django.contrib import admin

from .models import InvestorPreference, InvestorProfile


@admin.register(InvestorProfile)
class InvestorProfileAdmin(admin.ModelAdmin):
    list_display = ["user", "organization_name", "investor_type", "location"]
    search_fields = ["user__email", "user__full_name", "organization_name"]


@admin.register(InvestorPreference)
class InvestorPreferenceAdmin(admin.ModelAdmin):
    list_display = [
        "investor",
        "min_budget",
        "max_budget",
        "max_risk_level",
        "min_feasibility_score",
    ]
    search_fields = ["investor__email", "investor__full_name"]
