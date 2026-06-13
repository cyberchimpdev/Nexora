from rest_framework import serializers

from .models import EntrepreneurProfile


class EntrepreneurProfileSerializer(serializers.ModelSerializer):
    user_id = serializers.IntegerField(source="user.id", read_only=True)
    email = serializers.EmailField(source="user.email", read_only=True)
    full_name = serializers.CharField(source="user.full_name", read_only=True)
    role = serializers.CharField(source="user.role", read_only=True)

    class Meta:
        model = EntrepreneurProfile
        fields = [
            "id",
            "user",
            "user_id",
            "role",
            "email",
            "full_name",
            "bio",
            "location",
            "skills",
            "founder_type",
        ]

        read_only_fields = [
            "id",
            "user",
            "user_id",
            "role",
            "email",
            "full_name",
        ]
