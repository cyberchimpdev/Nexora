from rest_framework import permissions, status
from rest_framework.response import Response
from rest_framework.views import APIView

from accounts.models import User
from startups.models import StartupConcept
from startups.serializers import StartupConceptSerializer
from .models import InvestorPreference, InvestorProfile
from .serializers import InvestorPreferenceSerializer, InvestorProfileSerializer


class IsInvestor(permissions.BasePermission):
    def has_permission(self, request, view):
        return request.user.is_authenticated and request.user.role == User.Role.INVESTOR


class InvestorProfileView(APIView):
    permission_classes = [IsInvestor]

    def get(self, request):
        profile, _ = InvestorProfile.objects.get_or_create(user=request.user)
        return Response(InvestorProfileSerializer(profile).data)

    def patch(self, request):
        profile, _ = InvestorProfile.objects.get_or_create(user=request.user)
        serializer = InvestorProfileSerializer(profile, data=request.data, partial=True)
        serializer.is_valid(raise_exception=True)
        serializer.save(user=request.user)
        return Response(serializer.data)


class InvestorPreferenceView(APIView):
    permission_classes = [IsInvestor]

    def get(self, request):
        preference, _ = InvestorPreference.objects.get_or_create(
            investor=request.user,
            defaults={
                "min_budget": 50000,
                "max_budget": 200000,
                "preferred_categories": ["Agriculture / Food"],
                "preferred_locations": ["Nepal"],
                "max_risk_level": "medium",
                "min_feasibility_score": 75,
                "expected_return_preference": "Medium-term sustainable return",
            },
        )
        return Response(InvestorPreferenceSerializer(preference).data)

    def post(self, request):
        preference, _ = InvestorPreference.objects.get_or_create(investor=request.user)
        serializer = InvestorPreferenceSerializer(preference, data=request.data, partial=True)
        serializer.is_valid(raise_exception=True)
        serializer.save(investor=request.user)
        return Response(serializer.data, status=status.HTTP_200_OK)

    def patch(self, request):
        return self.post(request)


class InvestorMatchesView(APIView):
    permission_classes = [IsInvestor]

    def get(self, request):
        preference, _ = InvestorPreference.objects.get_or_create(investor=request.user)

        startups = StartupConcept.objects.select_related("founder").filter(
            is_published=True,
            required_investment__gte=preference.min_budget,
            required_investment__lte=preference.max_budget,
            feasibility_score__gte=preference.min_feasibility_score,
        )

        if preference.preferred_categories:
            startups = startups.filter(category__in=preference.preferred_categories)

        return Response(StartupConceptSerializer(startups, many=True).data)
