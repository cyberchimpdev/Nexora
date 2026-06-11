from __future__ import annotations

from typing import Any

from rest_framework import status
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from rest_framework.views import APIView

from .services import GeminiServiceError, generate_json


def _int_value(value: Any, fallback: int = 0) -> int:
    try:
        return int(value or fallback)
    except (TypeError, ValueError):
        return fallback


def fallback_report(data: dict[str, Any]) -> dict[str, Any]:
    problem = str(data.get("problem", "")).strip()
    solution = str(data.get("solution", "")).strip()
    category = str(data.get("category", "Startup")).strip()
    location = str(data.get("location", "Nepal")).strip()
    stage = str(data.get("stage", "Idea")).strip()

    available_budget = _int_value(data.get("available_budget"), 10000)
    required_investment = _int_value(
        data.get("required_investment"),
        max(available_budget * 3, 80000),
    )

    target_customers = [
        item.strip()
        for item in str(data.get("target_customers", "")).split(",")
        if item.strip()
    ]

    return {
        "startup_name": "Nexora Validated Concept",
        "one_line_pitch": solution[:180] or "A practical startup concept validated by Nexora.",
        "category": category,
        "location": location,
        "stage": stage,
        "problem": problem,
        "solution": solution,
        "required_investment": required_investment,
        "available_budget": available_budget,
        "use_of_funds": "MVP setup, customer validation, operations, marketing, and pilot delivery.",
        "target_customers": target_customers,
        "scores": {
            "feasibility_score": 76,
            "market_score": 72,
            "investment_readiness_score": 68,
            "impact_score": 80,
        },
        "revenue_model": {
            "primary": "Transaction or service fee",
            "secondary": "Subscription or premium partner access",
            "expected_monthly_revenue": "NPR 30,000–80,000 after initial validation",
            "assumption": "Based on early local adoption and repeat customer usage.",
        },
        "risk_analysis": [
            {
                "risk": "Demand validation risk",
                "level": "Medium",
                "mitigation": "Run interviews and a small paid pilot before scaling.",
            },
            {
                "risk": "Operational execution risk",
                "level": "Medium",
                "mitigation": "Start with a narrow local area and simple manual workflow.",
            },
        ],
        "budget_breakdown": [
            {"item": "MVP setup", "cost": f"NPR {int(required_investment * 0.30):,}"},
            {"item": "Marketing", "cost": f"NPR {int(required_investment * 0.20):,}"},
            {"item": "Operations", "cost": f"NPR {int(required_investment * 0.35):,}"},
            {"item": "Emergency buffer", "cost": f"NPR {int(required_investment * 0.15):,}"},
        ],
        "sdg_impact": {
            "primary_sdg": "SDG 8: Decent Work and Economic Growth",
            "impact_reason": "Supports local entrepreneurship, income generation, and small-business productivity.",
            "estimated_jobs_created": 3,
            "income_generation_level": "Medium",
        },
        "seven_day_action_plan": [
            "Day 1: Interview 10 target users.",
            "Day 2: Validate the strongest pain point.",
            "Day 3: Define the minimum paid offer.",
            "Day 4: Create a simple MVP workflow.",
            "Day 5: Run a small pilot.",
            "Day 6: Measure repeat demand and pricing response.",
            "Day 7: Prepare investor summary and publish to Nexora.",
        ],
        "pitch_script": f"{problem} Nexora validates this concept by showing how the proposed solution can become a practical, locally executable startup.",
        "warnings": [
            "Do not scale before confirming repeat demand.",
            "Avoid promising guaranteed investor returns.",
        ],
    }


class DemoStartupScenarioView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        prompt = """
Return ONLY valid JSON. No markdown.

Generate one fresh random demo-ready entrepreneurship startup idea for Nexora.

Rules:
- Must be practical for Nepal or South Asia.
- Must align with SDG 8: Decent Work and Economic Growth.
- Must not be a chatbot.
- Must be investor-analysis friendly.
- Make it different every time.
- Use realistic NPR values.

JSON schema:
{
  "problem": "specific painful problem",
  "solution": "specific practical solution",
  "location": "specific location",
  "category": "category name",
  "available_budget": 10000,
  "required_investment": 80000,
  "skills": "comma separated founder skills",
  "target_customers": "comma separated target customers",
  "stage": "Idea"
}
"""

        try:
            data = generate_json(prompt, realtime_research=True)
            return Response(data, status=status.HTTP_200_OK)
        except GeminiServiceError:
            return Response(
                {
                    "problem": "Small businesses in semi-urban Nepal struggle to manage unsold inventory and lose income from products that could be resold locally.",
                    "solution": "Create a local inventory rescue platform that connects small sellers with nearby discount buyers, resellers, and community groups.",
                    "location": "Nepal, semi-urban",
                    "category": "Retail",
                    "available_budget": 10000,
                    "required_investment": 80000,
                    "skills": "Sales, social media, local networking, basic logistics",
                    "target_customers": "Small retailers, households, resellers, local buyers",
                    "stage": "Idea",
                },
                status=status.HTTP_200_OK,
            )


class AnalyzeStartupView(APIView):
    permission_classes = [IsAuthenticated]

    def post(self, request):
        problem = str(request.data.get("problem", "")).strip()
        solution = str(request.data.get("solution", "")).strip()

        if not problem:
            return Response({"detail": "Problem is required."}, status=status.HTTP_400_BAD_REQUEST)

        if not solution:
            return Response({"detail": "Solution is required."}, status=status.HTTP_400_BAD_REQUEST)

        prompt = f"""
Return ONLY valid JSON. No markdown.

Create an investor-grade startup analysis report for Nexora.

Founder input:
Problem: {request.data.get("problem")}
Solution: {request.data.get("solution")}
Location: {request.data.get("location")}
Category: {request.data.get("category")}
Available budget: NPR {request.data.get("available_budget")}
Required investment: NPR {request.data.get("required_investment")}
Skills: {request.data.get("skills")}
Target customers: {request.data.get("target_customers")}
Stage: {request.data.get("stage")}

Rules:
- Make the report specific to this exact startup idea.
- Do not use generic text.
- Use Nepal/South Asia assumptions where relevant.
- seven_day_action_plan must be array of strings only.
- risk_analysis fields must be risk, level, mitigation.
- budget_breakdown fields must be item, cost.
- Scores must be 0-100.

JSON schema:
{{
  "startup_name": "string",
  "one_line_pitch": "string",
  "category": "string",
  "location": "string",
  "stage": "Idea",
  "problem": "string",
  "solution": "string",
  "required_investment": 80000,
  "available_budget": 10000,
  "use_of_funds": "string",
  "target_customers": ["string"],
  "scores": {{
    "feasibility_score": 80,
    "market_score": 75,
    "investment_readiness_score": 70,
    "impact_score": 85
  }},
  "revenue_model": {{
    "primary": "string",
    "secondary": "string",
    "expected_monthly_revenue": "string",
    "assumption": "string"
  }},
  "risk_analysis": [
    {{
      "risk": "string",
      "level": "Low",
      "mitigation": "string"
    }}
  ],
  "budget_breakdown": [
    {{
      "item": "string",
      "cost": "NPR 10000"
    }}
  ],
  "sdg_impact": {{
    "primary_sdg": "SDG 8: Decent Work and Economic Growth",
    "impact_reason": "string",
    "estimated_jobs_created": 3,
    "income_generation_level": "Medium"
  }},
  "seven_day_action_plan": [
    "Day 1: string",
    "Day 2: string",
    "Day 3: string",
    "Day 4: string",
    "Day 5: string",
    "Day 6: string",
    "Day 7: string"
  ],
  "pitch_script": "string",
  "warnings": ["string"]
}}
"""

        try:
            data = generate_json(prompt, realtime_research=False)
            return Response(data, status=status.HTTP_200_OK)
        except GeminiServiceError:
            return Response(fallback_report(request.data), status=status.HTTP_200_OK)
