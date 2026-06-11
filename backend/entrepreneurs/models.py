from __future__ import annotations

from django.conf import settings
from django.db import models


class EntrepreneurProfile(models.Model):
    user = models.OneToOneField(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name="entrepreneur_profile",
    )
    bio = models.TextField(blank=True)
    location = models.CharField(max_length=120, blank=True)
    skills = models.TextField(blank=True)
    founder_type = models.CharField(max_length=80, blank=True)

    def __str__(self) -> str:
        return f"EntrepreneurProfile({self.user.email})"
