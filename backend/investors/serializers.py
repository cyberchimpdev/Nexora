from rest_framework import serializers

from .models import InvestorPreference, InvestorProfile


class InvestorProfileSerializer(serializers.ModelSerializer):
    user_id = serializers.IntegerField(source="user.id", read_only=True)
    email = serializers.EmailField(source="user.email", read_only=True)
    full_name = serializers.CharField(source="user.full_name", read_only=True)
    role = serializers.CharField(source="user.role", read_only=True)

    class Meta:
        model = InvestorProfile
        fields = [
            "id",
            "user",
            "user_id",
            "role",
            "email",
            "full_name",
            "organization_name",
            "investor_type",
            "location",
            "short_bio",
        ]
        read_only_fields = [
            "id",
            "user",
            "user_id",
            "role",
            "email",
            "full_name",
        ]


class InvestorPreferenceSerializer(serializers.ModelSerializer):
    class Meta:
        model = InvestorPreference
        fields = [
            "id",
            "investor",
            "min_budget",
            "max_budget",
            "preferred_categories",
            "preferred_locations",
            "max_risk_level",
            "min_feasibility_score",
            "expected_return_preference",
        ]
        read_only_fields = ["id", "investor"]

    def validate(self, attrs):
        min_budget = attrs.get(
            "min_budget",
            getattr(self.instance, "min_budget", 0),
        )
        max_budget = attrs.get(
            "max_budget",
            getattr(self.instance, "max_budget", 0),
        )

        if max_budget and min_budget and min_budget > max_budget:
            raise serializers.ValidationError(
                {
                    "max_budget": "Maximum budget must be greater than minimum budget."
                }
            )

        return attrs
