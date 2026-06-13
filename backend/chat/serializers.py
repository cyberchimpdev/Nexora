from __future__ import annotations

from typing import Any

from rest_framework import serializers

from .models import Conversation, Message


class MessageSerializer(serializers.ModelSerializer):
    sender_name = serializers.CharField(source="sender.full_name", read_only=True)
    sender_role = serializers.CharField(source="sender.role", read_only=True)
    receiver_name = serializers.CharField(source="receiver.full_name", read_only=True)

    class Meta:
        model = Message
        fields = [
            "id",
            "conversation",
            "sender",
            "sender_name",
            "sender_role",
            "receiver",
            "receiver_name",
            "body",
            "is_read",
            "created_at",
        ]
        read_only_fields = [
            "id",
            "conversation",
            "sender",
            "sender_name",
            "sender_role",
            "receiver",
            "receiver_name",
            "is_read",
            "created_at",
        ]


class ConversationSerializer(serializers.ModelSerializer):
    startup_name = serializers.CharField(source="startup.name", read_only=True)
    startup_category = serializers.CharField(source="startup.category", read_only=True)

    entrepreneur_name = serializers.CharField(
        source="entrepreneur.full_name",
        read_only=True,
    )
    investor_name = serializers.CharField(
        source="investor.full_name",
        read_only=True,
    )

    participant_id = serializers.SerializerMethodField()
    participant_name = serializers.SerializerMethodField()
    participant_role = serializers.SerializerMethodField()

    unread_count = serializers.SerializerMethodField()

    class Meta:
        model = Conversation
        fields = [
            "id",
            "startup",
            "startup_name",
            "startup_category",
            "entrepreneur",
            "entrepreneur_name",
            "investor",
            "investor_name",
            "participant_id",
            "participant_name",
            "participant_role",
            "status",
            "last_message",
            "unread_count",
            "updated_at",
            "created_at",
        ]
        read_only_fields = [
            "id",
            "startup_name",
            "startup_category",
            "entrepreneur",
            "entrepreneur_name",
            "investor",
            "investor_name",
            "participant_id",
            "participant_name",
            "participant_role",
            "last_message",
            "unread_count",
            "updated_at",
            "created_at",
        ]

    def _get_current_user(self) -> Any | None:
        request = self.context.get("request")
        if not request or not request.user.is_authenticated:
            return None
        return request.user

    def _get_participant(self, obj: Conversation) -> Any | None:
        user = self._get_current_user()

        if not user:
            return None

        if obj.investor_id == user.id:
            return obj.entrepreneur

        if obj.entrepreneur_id == user.id:
            return obj.investor

        return None

    def get_participant_id(self, obj: Conversation) -> int | None:
        participant = self._get_participant(obj)
        return participant.id if participant else None

    def get_participant_name(self, obj: Conversation) -> str:
        participant = self._get_participant(obj)
        return participant.full_name if participant else ""

    def get_participant_role(self, obj: Conversation) -> str:
        participant = self._get_participant(obj)
        return participant.role if participant else ""

    def get_unread_count(self, obj: Conversation) -> int:
        user = self._get_current_user()

        if not user:
            return 0

        return obj.messages.filter(receiver=user, is_read=False).count()


class ConversationDetailSerializer(ConversationSerializer):
    messages = MessageSerializer(many=True, read_only=True)

    class Meta(ConversationSerializer.Meta):
        fields = ConversationSerializer.Meta.fields + ["messages"]


class StartConversationSerializer(serializers.Serializer):
    startup = serializers.IntegerField()
    message = serializers.CharField(required=False, allow_blank=True)


class SendMessageSerializer(serializers.Serializer):
    body = serializers.CharField(max_length=3000)


class UpdateConversationStatusSerializer(serializers.Serializer):
    status = serializers.ChoiceField(choices=Conversation.Status.choices)
