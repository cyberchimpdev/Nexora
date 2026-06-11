from __future__ import annotations

from django.conf import settings
from django.db import models


class InvestorProfile(models.Model):
    user = models.OneToOneField(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name="investor_profile",
    )
    organization_name = models.CharField(max_length=160, blank=True)
    investor_type = models.CharField(max_length=80, blank=True)
    location = models.CharField(max_length=120, blank=True)
    short_bio = models.TextField(blank=True)

    def __str__(self) -> str:
        return f"InvestorProfile({self.user.email})"


class InvestorPreference(models.Model):
    class RiskLevel(models.TextChoices):
        LOW = "low", "Low"
        MEDIUM = "medium", "Medium"
        HIGH = "high", "High"

    investor = models.OneToOneField(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name="investor_preference",
    )
    min_budget = models.PositiveIntegerField(default=0)
    max_budget = models.PositiveIntegerField(default=0)
    preferred_categories = models.JSONField(default=list, blank=True)
    preferred_locations = models.JSONField(default=list, blank=True)
    max_risk_level = models.CharField(
        max_length=20,
        choices=RiskLevel.choices,
        default=RiskLevel.MEDIUM,
    )
    min_feasibility_score = models.PositiveIntegerField(default=0)
    expected_return_preference = models.CharField(max_length=255, blank=True)

    def __str__(self) -> str:
        return f"Preference({self.investor.email})"
