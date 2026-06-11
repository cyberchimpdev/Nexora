from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from rest_framework.views import APIView

from accounts.models import User
from .models import EntrepreneurProfile
from .serializers import EntrepreneurProfileSerializer


class EntrepreneurProfileView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        if request.user.role != User.Role.ENTREPRENEUR:
            return Response({"detail": "Only entrepreneurs can access this profile."}, status=403)

        profile, _ = EntrepreneurProfile.objects.get_or_create(user=request.user)
        return Response(EntrepreneurProfileSerializer(profile).data)

    def patch(self, request):
        if request.user.role != User.Role.ENTREPRENEUR:
            return Response({"detail": "Only entrepreneurs can update this profile."}, status=403)

        profile, _ = EntrepreneurProfile.objects.get_or_create(user=request.user)
        serializer = EntrepreneurProfileSerializer(profile, data=request.data, partial=True)
        serializer.is_valid(raise_exception=True)
        serializer.save(user=request.user)
        return Response(serializer.data)
