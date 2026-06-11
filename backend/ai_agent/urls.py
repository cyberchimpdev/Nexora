from django.urls import path

from .views import AnalyzeStartupView, DemoStartupScenarioView

urlpatterns = [
    path("analyze-startup/", AnalyzeStartupView.as_view(), name="analyze-startup"),
    path("demo-scenario/", DemoStartupScenarioView.as_view(), name="demo-scenario"),
]
