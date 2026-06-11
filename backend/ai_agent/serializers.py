from __future__ import annotations

from rest_framework import serializers


class AnalyzeConceptSerializer(serializers.Serializer):
    problem = serializers.CharField(min_length=20)
    solution = serializers.CharField(min_length=20)
    location = serializers.CharField(max_length=150)
    available_budget = serializers.IntegerField(min_value=0)
    required_investment = serializers.IntegerField(min_value=1)
    skills = serializers.CharField()
    target_customers = serializers.CharField()
    category = serializers.CharField(max_length=120)
    stage = serializers.CharField(max_length=80)

    def validate(self, attrs):
        if attrs["required_investment"] <= attrs["available_budget"]:
            raise serializers.ValidationError(
                {
                    "required_investment": "Required investment should be greater than available budget."
                }
            )
        return attrs


class InvestorMatchSerializer(serializers.Serializer):
    investor = serializers.DictField()
    startup = serializers.DictField()


class GeneratePitchSerializer(serializers.Serializer):
    startup = serializers.DictField()
