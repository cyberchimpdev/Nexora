from __future__ import annotations

from django.conf import settings
from django.db import models


class StartupConcept(models.Model):
    class RiskLevel(models.TextChoices):
        LOW = "low", "Low"
        MEDIUM = "medium", "Medium"
        HIGH = "high", "High"

    founder = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name="startup_concepts",
    )
    name = models.CharField(max_length=180)
    problem = models.TextField()
    solution = models.TextField()
    category = models.CharField(max_length=100)
    location = models.CharField(max_length=120)
    stage = models.CharField(max_length=80, default="Idea")

    required_investment = models.PositiveIntegerField(default=0)
    available_budget = models.PositiveIntegerField(default=0)
    use_of_funds = models.TextField(blank=True)
    expected_monthly_revenue = models.CharField(max_length=120, blank=True)
    target_customers = models.JSONField(default=list, blank=True)

    feasibility_score = models.PositiveIntegerField(default=0)
    market_score = models.PositiveIntegerField(default=0)
    investment_readiness_score = models.PositiveIntegerField(default=0)
    impact_score = models.PositiveIntegerField(default=0)

    risk_level = models.CharField(
        max_length=20,
        choices=RiskLevel.choices,
        default=RiskLevel.MEDIUM,
    )

    pitch_summary = models.TextField(blank=True)
    ai_report = models.JSONField(default=dict, blank=True)
    is_published = models.BooleanField(default=False)

    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ["-created_at"]

    def __str__(self) -> str:
        return self.name


class StartupWatchlist(models.Model):
    investor = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name="watchlist_items",
    )
    startup = models.ForeignKey(
        StartupConcept,
        on_delete=models.CASCADE,
        related_name="watchlisted_by",
    )
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        unique_together = ["investor", "startup"]
        ordering = ["-created_at"]

    def __str__(self) -> str:
        return f"{self.investor.email} -> {self.startup.name}"
