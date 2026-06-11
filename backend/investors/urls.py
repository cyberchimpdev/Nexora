from django.urls import path
from .views import InvestorMatchesView, InvestorPreferenceView, InvestorProfileView

urlpatterns = [
    path("profile/", InvestorProfileView.as_view(), name="investor-profile"),
    path("preferences/", InvestorPreferenceView.as_view(), name="investor-preferences"),
    path("matches/", InvestorMatchesView.as_view(), name="investor-matches"),
]
