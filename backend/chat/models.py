from __future__ import annotations

from django.conf import settings
from django.db import models

from startups.models import StartupConcept


class Conversation(models.Model):
    class Status(models.TextChoices):
        INTERESTED = "interested", "Interested"
        NEGOTIATING = "negotiating", "Negotiating"
        DEAL_STARTED = "deal_started", "Deal Started"
        REJECTED = "rejected", "Rejected"

    startup = models.ForeignKey(
        StartupConcept,
        on_delete=models.CASCADE,
        related_name="conversations",
    )
    entrepreneur = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name="entrepreneur_conversations",
    )
    investor = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name="investor_conversations",
    )
    status = models.CharField(
        max_length=20,
        choices=Status.choices,
        default=Status.INTERESTED,
    )
    last_message = models.TextField(blank=True)
    updated_at = models.DateTimeField(auto_now=True)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        unique_together = ["startup", "entrepreneur", "investor"]
        ordering = ["-updated_at"]

    def __str__(self) -> str:
        return f"{self.startup.name} conversation"


class Message(models.Model):
    conversation = models.ForeignKey(
        Conversation,
        on_delete=models.CASCADE,
        related_name="messages",
    )
    sender = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name="sent_messages",
    )
    receiver = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name="received_messages",
    )
    body = models.TextField()
    is_read = models.BooleanField(default=False)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["created_at"]

    def __str__(self) -> str:
        return f"Message({self.sender.email})"
