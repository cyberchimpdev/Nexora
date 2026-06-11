from rest_framework import serializers
from .models import EntrepreneurProfile


class EntrepreneurProfileSerializer(serializers.ModelSerializer):
    email = serializers.EmailField(source="user.email", read_only=True)
    full_name = serializers.CharField(source="user.full_name", read_only=True)

    class Meta:
        model = EntrepreneurProfile
        fields = [
            "id",
            "user",
            "email",
            "full_name",
            "bio",
            "location",
            "skills",
            "founder_type",
        ]
        read_only_fields = ["id", "user", "email", "full_name"]
