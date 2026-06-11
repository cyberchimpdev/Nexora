from django.contrib import admin

from .models import EntrepreneurProfile


@admin.register(EntrepreneurProfile)
class EntrepreneurProfileAdmin(admin.ModelAdmin):
    list_display = ["user", "location", "founder_type"]
    search_fields = ["user__email", "user__full_name", "location", "skills"]
