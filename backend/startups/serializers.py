from rest_framework import serializers
from .models import StartupConcept, StartupWatchlist


class StartupConceptSerializer(serializers.ModelSerializer):
    founder_name = serializers.CharField(source="founder.full_name", read_only=True)
    founder_email = serializers.EmailField(source="founder.email", read_only=True)

    class Meta:
        model = StartupConcept
        fields = [
            "id",
            "founder",
            "founder_name",
            "founder_email",
            "name",
            "problem",
            "solution",
            "category",
            "location",
            "stage",
            "required_investment",
            "available_budget",
            "use_of_funds",
            "expected_monthly_revenue",
            "target_customers",
            "feasibility_score",
            "market_score",
            "investment_readiness_score",
            "impact_score",
            "risk_level",
            "pitch_summary",
            "ai_report",
            "is_published",
            "created_at",
            "updated_at",
        ]
        read_only_fields = [
            "id",
            "founder",
            "founder_name",
            "founder_email",
            "created_at",
            "updated_at",
        ]


class StartupWatchlistSerializer(serializers.ModelSerializer):
    startup_detail = StartupConceptSerializer(source="startup", read_only=True)

    class Meta:
        model = StartupWatchlist
        fields = ["id", "investor", "startup", "startup_detail", "created_at"]
        read_only_fields = ["id", "investor", "created_at"]
