from rest_framework.routers import DefaultRouter
from .views import StartupConceptViewSet, StartupWatchlistViewSet

router = DefaultRouter()
router.register("startups", StartupConceptViewSet, basename="startups")
router.register("watchlist", StartupWatchlistViewSet, basename="watchlist")

urlpatterns = router.urls
