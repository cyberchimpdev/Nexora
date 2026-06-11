from rest_framework import permissions, status, viewsets
from rest_framework.decorators import action
from rest_framework.response import Response

from accounts.models import User
from .models import StartupConcept, StartupWatchlist
from .serializers import StartupConceptSerializer, StartupWatchlistSerializer


class IsInvestor(permissions.BasePermission):
    def has_permission(self, request, view):
        return request.user.is_authenticated and request.user.role == User.Role.INVESTOR


class StartupConceptViewSet(viewsets.ModelViewSet):
    serializer_class = StartupConceptSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        queryset = StartupConcept.objects.select_related("founder").order_by("-created_at")

        if self.action == "marketplace":
            return queryset.filter(is_published=True)

        if self.action == "my":
            return queryset.filter(founder=self.request.user)

        if self.action == "retrieve":
            if self.request.user.role == User.Role.ENTREPRENEUR:
                return queryset.filter(founder=self.request.user)
            return queryset.filter(is_published=True)

        if self.request.user.role == User.Role.ENTREPRENEUR:
            return queryset.filter(founder=self.request.user)

        return queryset.filter(is_published=True)

    def perform_create(self, serializer):
        serializer.save(founder=self.request.user)

    def create(self, request, *args, **kwargs):
        if request.user.role != User.Role.ENTREPRENEUR:
            return Response(
                {"detail": "Only entrepreneurs can create startup concepts."},
                status=status.HTTP_403_FORBIDDEN,
            )
        return super().create(request, *args, **kwargs)

    def update(self, request, *args, **kwargs):
        startup = self.get_object()
        if startup.founder != request.user:
            return Response(
                {"detail": "You can only update your own startup concept."},
                status=status.HTTP_403_FORBIDDEN,
            )
        return super().update(request, *args, **kwargs)

    def partial_update(self, request, *args, **kwargs):
        startup = self.get_object()
        if startup.founder != request.user:
            return Response(
                {"detail": "You can only update your own startup concept."},
                status=status.HTTP_403_FORBIDDEN,
            )
        return super().partial_update(request, *args, **kwargs)

    def destroy(self, request, *args, **kwargs):
        startup = self.get_object()
        if startup.founder != request.user:
            return Response(
                {"detail": "You can only delete your own startup concept."},
                status=status.HTTP_403_FORBIDDEN,
            )
        return super().destroy(request, *args, **kwargs)

    @action(detail=False, methods=["get"], url_path="my")
    def my(self, request):
        serializer = self.get_serializer(self.get_queryset(), many=True)
        return Response(serializer.data)

    @action(detail=False, methods=["get"], url_path="marketplace")
    def marketplace(self, request):
        serializer = self.get_serializer(self.get_queryset(), many=True)
        return Response(serializer.data)

    @action(detail=True, methods=["patch"], url_path="publish")
    def publish(self, request, pk=None):
        startup = self.get_object()

        if startup.founder != request.user:
            return Response(
                {"detail": "You can only publish your own concept."},
                status=status.HTTP_403_FORBIDDEN,
            )

        startup.is_published = not startup.is_published
        startup.save(update_fields=["is_published", "updated_at"])

        return Response(self.get_serializer(startup).data)


class StartupWatchlistViewSet(viewsets.ModelViewSet):
    serializer_class = StartupWatchlistSerializer
    permission_classes = [IsInvestor]

    def get_queryset(self):
        return (
            StartupWatchlist.objects.select_related(
                "investor",
                "startup",
                "startup__founder",
            )
            .filter(investor=self.request.user)
            .order_by("-created_at")
        )

    def create(self, request, *args, **kwargs):
        startup_id = request.data.get("startup")

        if not startup_id:
            return Response(
                {"detail": "Startup id is required."},
                status=status.HTTP_400_BAD_REQUEST,
            )

        try:
            startup = StartupConcept.objects.get(
                id=startup_id,
                is_published=True,
            )
        except StartupConcept.DoesNotExist:
            return Response(
                {"detail": "Published startup not found."},
                status=status.HTTP_404_NOT_FOUND,
            )

        watchlist_item, created = StartupWatchlist.objects.get_or_create(
            investor=request.user,
            startup=startup,
        )

        serializer = self.get_serializer(watchlist_item)

        return Response(
            serializer.data,
            status=status.HTTP_201_CREATED if created else status.HTTP_200_OK,
        )
