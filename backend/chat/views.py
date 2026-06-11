from __future__ import annotations

from django.db.models import Q
from rest_framework import permissions, status, viewsets
from rest_framework.decorators import action
from rest_framework.response import Response

from accounts.models import User
from startups.models import StartupConcept
from .models import Conversation, Message
from .serializers import (
    ConversationDetailSerializer,
    ConversationSerializer,
    SendMessageSerializer,
    StartConversationSerializer,
    UpdateConversationStatusSerializer,
)


class ConversationViewSet(viewsets.ViewSet):
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        return (
            Conversation.objects.select_related(
                "startup",
                "startup__founder",
                "entrepreneur",
                "investor",
            )
            .prefetch_related("messages", "messages__sender", "messages__receiver")
            .filter(Q(entrepreneur=self.request.user) | Q(investor=self.request.user))
            .order_by("-updated_at")
        )

    def list(self, request):
        conversations = self.get_queryset()
        serializer = ConversationSerializer(
            conversations,
            many=True,
            context={"request": request},
        )
        return Response(serializer.data)

    def retrieve(self, request, pk=None):
        try:
            conversation = self.get_queryset().get(pk=pk)
        except Conversation.DoesNotExist:
            return Response(
                {"detail": "Conversation not found."},
                status=status.HTTP_404_NOT_FOUND,
            )

        serializer = ConversationDetailSerializer(
            conversation,
            context={"request": request},
        )
        return Response(serializer.data)

    @action(detail=False, methods=["post"], url_path="start")
    def start(self, request):
        if request.user.role != User.Role.INVESTOR:
            return Response(
                {"detail": "Only investors can start conversations."},
                status=status.HTTP_403_FORBIDDEN,
            )

        serializer = StartConversationSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)

        try:
            startup = StartupConcept.objects.select_related("founder").get(
                id=serializer.validated_data["startup"],
                is_published=True,
            )
        except StartupConcept.DoesNotExist:
            return Response(
                {"detail": "Published startup not found."},
                status=status.HTTP_404_NOT_FOUND,
            )

        if startup.founder == request.user:
            return Response(
                {"detail": "You cannot start a conversation with yourself."},
                status=status.HTTP_400_BAD_REQUEST,
            )

        conversation, _ = Conversation.objects.get_or_create(
            startup=startup,
            entrepreneur=startup.founder,
            investor=request.user,
        )

        message_body = serializer.validated_data.get("message", "").strip()

        if message_body:
            Message.objects.create(
                conversation=conversation,
                sender=request.user,
                receiver=startup.founder,
                body=message_body,
            )
            conversation.last_message = message_body
            conversation.save(update_fields=["last_message", "updated_at"])

        output = ConversationDetailSerializer(
            conversation,
            context={"request": request},
        )
        return Response(output.data, status=status.HTTP_201_CREATED)

    @action(detail=True, methods=["post"], url_path="messages")
    def send_message(self, request, pk=None):
        try:
            conversation = self.get_queryset().get(pk=pk)
        except Conversation.DoesNotExist:
            return Response(
                {"detail": "Conversation not found."},
                status=status.HTTP_404_NOT_FOUND,
            )

        serializer = SendMessageSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)

        if request.user == conversation.entrepreneur:
            receiver = conversation.investor
        elif request.user == conversation.investor:
            receiver = conversation.entrepreneur
        else:
            return Response(
                {"detail": "You are not part of this conversation."},
                status=status.HTTP_403_FORBIDDEN,
            )

        message = Message.objects.create(
            conversation=conversation,
            sender=request.user,
            receiver=receiver,
            body=serializer.validated_data["body"],
        )

        conversation.last_message = message.body
        conversation.save(update_fields=["last_message", "updated_at"])

        return Response(MessageSerializer(message).data, status=status.HTTP_201_CREATED)

    @action(detail=True, methods=["patch"], url_path="status")
    def update_status(self, request, pk=None):
        try:
            conversation = self.get_queryset().get(pk=pk)
        except Conversation.DoesNotExist:
            return Response(
                {"detail": "Conversation not found."},
                status=status.HTTP_404_NOT_FOUND,
            )

        if request.user != conversation.investor:
            return Response(
                {"detail": "Only investor can update deal status."},
                status=status.HTTP_403_FORBIDDEN,
            )

        serializer = UpdateConversationStatusSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)

        conversation.status = serializer.validated_data["status"]
        conversation.save(update_fields=["status", "updated_at"])

        output = ConversationSerializer(conversation, context={"request": request})
        return Response(output.data)

    @action(detail=True, methods=["patch"], url_path="read")
    def mark_read(self, request, pk=None):
        try:
            conversation = self.get_queryset().get(pk=pk)
        except Conversation.DoesNotExist:
            return Response(
                {"detail": "Conversation not found."},
                status=status.HTTP_404_NOT_FOUND,
            )

        conversation.messages.filter(receiver=request.user, is_read=False).update(
            is_read=True
        )

        return Response({"detail": "Messages marked as read."})
