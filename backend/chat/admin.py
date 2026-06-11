from django.contrib import admin

from .models import Conversation, Message


@admin.register(Conversation)
class ConversationAdmin(admin.ModelAdmin):
    list_display = [
        "startup",
        "entrepreneur",
        "investor",
        "status",
        "updated_at",
    ]
    list_filter = ["status"]
    search_fields = [
        "startup__name",
        "entrepreneur__email",
        "investor__email",
    ]


@admin.register(Message)
class MessageAdmin(admin.ModelAdmin):
    list_display = ["conversation", "sender", "receiver", "is_read", "created_at"]
    list_filter = ["is_read"]
    search_fields = ["body", "sender__email", "receiver__email"]
