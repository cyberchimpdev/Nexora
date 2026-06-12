from django.urls import path
from rest_framework_simplejwt.views import TokenRefreshView

# Added PublicUserProfileView to the list below
from .views import (
    GoogleLoginView,
    LoginView,
    LogoutView,
    MeView,
    RegisterView,
    PublicUserProfileView
)

urlpatterns = [
    path("register/", RegisterView.as_view(), name="register"),
    path("login/", LoginView.as_view(), name="login"),
    path("google/", GoogleLoginView.as_view(), name="google-login"),
    path("me/", MeView.as_view(), name="me"),
    path("users/<int:user_id>/profile/", PublicUserProfileView.as_view(), name="public-profile"),
    path("logout/", LogoutView.as_view(), name="logout"),
    path("token/refresh/", TokenRefreshView.as_view(), name="token-refresh"),
]
