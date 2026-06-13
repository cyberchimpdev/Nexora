from __future__ import annotations

from django.conf import settings
from django.shortcuts import get_object_or_404
from google.auth.transport import requests as google_requests
from google.oauth2 import id_token
from rest_framework import status
from rest_framework.permissions import AllowAny, IsAuthenticated
from rest_framework.response import Response
from rest_framework.views import APIView

from entrepreneurs.models import EntrepreneurProfile
from entrepreneurs.serializers import EntrepreneurProfileSerializer
from investors.models import InvestorProfile
from investors.serializers import InvestorProfileSerializer

from .models import User
from .serializers import (
    GoogleLoginSerializer,
    LoginSerializer,
    RegisterSerializer,
    UserSerializer,
    build_auth_response,
)


class RegisterView(APIView):
    permission_classes = [AllowAny]

    def post(self, request):
        serializer = RegisterSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)

        user = serializer.save()

        return Response(
            build_auth_response(user),
            status=status.HTTP_201_CREATED,
        )


class LoginView(APIView):
    permission_classes = [AllowAny]

    def post(self, request):
        serializer = LoginSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)

        user = serializer.validated_data["user"]

        return Response(
            build_auth_response(user),
            status=status.HTTP_200_OK,
        )


class GoogleLoginView(APIView):
    permission_classes = [AllowAny]

    def post(self, request):
        serializer = GoogleLoginSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)

        credential = serializer.validated_data["credential"]
        selected_role = serializer.validated_data.get(
            "role",
            User.Role.ENTREPRENEUR,
        )

        try:
            payload = id_token.verify_oauth2_token(
                credential,
                google_requests.Request(),
                settings.GOOGLE_CLIENT_ID,
            )
        except ValueError:
            return Response(
                {"detail": "Invalid Google credential."},
                status=status.HTTP_400_BAD_REQUEST,
            )

        email = payload.get("email")
        full_name = payload.get("name") or email

        if not email:
            return Response(
                {"detail": "Google account email not available."},
                status=status.HTTP_400_BAD_REQUEST,
            )

        user, created = User.objects.get_or_create(
            email=email.lower(),
            defaults={
                "full_name": full_name,
                "role": selected_role,
                "auth_provider": User.AuthProvider.GOOGLE,
            },
        )

        if created:
            user.set_unusable_password()
            user.save(update_fields=["password"])

        return Response(
            build_auth_response(user),
            status=status.HTTP_200_OK,
        )


class MeView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        return Response(
            UserSerializer(request.user).data,
            status=status.HTTP_200_OK,
        )


class PublicUserProfileView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request, user_id):
        user = get_object_or_404(User, id=user_id)

        if user.role == User.Role.ENTREPRENEUR:
            profile, _ = EntrepreneurProfile.objects.get_or_create(user=user)
            profile_data = EntrepreneurProfileSerializer(profile).data
        else:
            profile, _ = InvestorProfile.objects.get_or_create(user=user)
            profile_data = InvestorProfileSerializer(profile).data

        return Response(
            {
                "id": user.id,
                "full_name": user.full_name,
                "email": user.email,
                "role": user.role,
                "profile": profile_data,
            },
            status=status.HTTP_200_OK,
        )


class LogoutView(APIView):
    permission_classes = [IsAuthenticated]

    def post(self, request):
        return Response(
            {"detail": "Logged out successfully."},
            status=status.HTTP_200_OK,
        )
