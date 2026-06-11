from django.urls import path
from .views import EntrepreneurProfileView

urlpatterns = [
    path("profile/", EntrepreneurProfileView.as_view(), name="entrepreneur-profile"),
]
