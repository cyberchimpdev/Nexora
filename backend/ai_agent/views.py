from __future__ import annotations

import random
import time
import uuid
from typing import Any

from rest_framework import status
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from rest_framework.views import APIView

from .services import GeminiServiceError, generate_json


CATEGORIES = [
    "Education",
    "Health",
    "Retail",
    "Logistics",
    "Technology",
    "Green Business",
    "Tourism",
    "Finance",
    "Agriculture / Food",
    "Manufacturing",
    "Local Services",
    "Creative Economy",
    "Construction",
    "Clean Energy",
    "Mobility",
    "Sports",
    "Media",
    "Beauty",
    "Real Estate Services",
]


LOCATIONS = [
    "Kathmandu, Nepal",
    "Pokhara, Nepal",
    "Lalitpur, Nepal",
    "Biratnagar, Nepal",
    "Butwal, Nepal",
    "Chitwan, Nepal",
    "Janakpur, Nepal",
    "Dharan, Nepal",
    "Delhi, India",
    "Bangalore, India",
    "Dhaka, Bangladesh",
    "Colombo, Sri Lanka",
    "Thimphu, Bhutan",
]


def _int_value(value: Any, fallback: int = 0) -> int:
    try:
        return int(float(value or fallback))
    except (TypeError, ValueError):
        return fallback


def _normalize_budget(data: dict[str, Any]) -> dict[str, Any]:
    available_budget = _int_value(data.get("available_budget"), 25000)
    required_investment = _int_value(
        data.get("required_investment"),
        max(available_budget * 5, 100000),
    )

    if required_investment <= available_budget:
        required_investment = max(available_budget * 5, available_budget + 50000)

    data["available_budget"] = available_budget
    data["required_investment"] = required_investment
    return data


def _validate_demo_payload(data: dict[str, Any]) -> dict[str, Any]:
    required_fields = [
        "problem",
        "solution",
        "location",
        "category",
        "available_budget",
        "required_investment",
        "skills",
        "target_customers",
        "stage",
    ]

    missing = [field for field in required_fields if not data.get(field)]

    if missing:
        raise GeminiServiceError(f"Gemini returned incomplete demo data. Missing: {', '.join(missing)}")

    data = _normalize_budget(data)

    if data["category"] not in CATEGORIES:
        data["category"] = "Other"

    data["stage"] = data.get("stage") or "Idea"

    return data


def _validate_analysis_payload(data: dict[str, Any], category: str, location: str) -> dict[str, Any]:
    required_fields = [
        "startup_name",
        "one_line_pitch",
        "problem",
        "solution",
        "required_investment",
        "available_budget",
        "scores",
        "revenue_model",
        "risk_analysis",
        "budget_breakdown",
        "sdg_impact",
        "seven_day_action_plan",
        "pitch_script",
        "warnings",
    ]

    missing = [field for field in required_fields if not data.get(field)]

    if missing:
        raise GeminiServiceError(f"Gemini returned incomplete analysis data. Missing: {', '.join(missing)}")

    data = _normalize_budget(data)
    data["category"] = category
    data["location"] = location
    data["stage"] = data.get("stage") or "Idea"

    return data


class DemoStartupScenarioView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        nonce = str(uuid.uuid4())
        seed = int(time.time() * 1000) + random.randint(10000, 99999)
        forced_category = random.choice(CATEGORIES)
        forced_location = random.choice(LOCATIONS)

        prompt = f"""
Return ONLY valid JSON. No markdown.

Generate ONE brand-new random entrepreneurship startup scenario for Nexora.

Uniqueness nonce: {nonce}
Random seed: {seed}

Hard constraints:
- The category MUST be: {forced_category}
- The location MUST be: {forced_location}
- Do not use agriculture unless the forced category is Agriculture / Food.
- Do not use education unless the forced category is Education.
- Do not reuse common examples like vegetable waste, tutoring marketplace, clinic queue, handmade crafts, or hotel booking.
- Do not return generic text.
- Every click/request must create a different problem and solution.
- Must not be a chatbot.
- Must be practical for a 24-48 hour hackathon demo.
- Must align with SDG 8: Decent Work and Economic Growth.
- Budget must be realistic in NPR.
- required_investment must be greater than available_budget.

Return this exact JSON structure:
{{
  "problem": "specific painful problem in {forced_category} at {forced_location}",
  "solution": "specific practical startup solution for that problem",
  "location": "{forced_location}",
  "category": "{forced_category}",
  "available_budget": 25000,
  "required_investment": 150000,
  "skills": "comma separated founder skills relevant to this idea",
  "target_customers": "comma separated target customers",
  "stage": "Idea"
}}
"""

        try:
            data = generate_json(prompt, realtime_research=False)
            data = _validate_demo_payload(data)
            return Response(data, status=status.HTTP_200_OK)

        except GeminiServiceError as exc:
            return Response(
                {"detail": f"Gemini failed to generate complete random demo data: {exc}"},
                status=status.HTTP_502_BAD_GATEWAY,
            )


class AnalyzeStartupView(APIView):
    permission_classes = [IsAuthenticated]

    def post(self, request):
        problem = str(request.data.get("problem", "")).strip()
        solution = str(request.data.get("solution", "")).strip()
        category = str(request.data.get("category", "Startup")).strip()
        location = str(request.data.get("location", "Local Market")).strip()

        if not problem:
            return Response({"detail": "Problem is required."}, status=status.HTTP_400_BAD_REQUEST)

        if not solution:
            return Response({"detail": "Solution is required."}, status=status.HTTP_400_BAD_REQUEST)

        nonce = str(uuid.uuid4())
        seed = int(time.time() * 1000) + random.randint(10000, 99999)

        prompt = f"""
Return ONLY valid JSON. No markdown.

You are Nexora, an investor-grade startup analyst.

Generate a complete startup analysis report from this founder input.

Uniqueness nonce: {nonce}
Random analysis seed: {seed}

Founder input:
Problem: {request.data.get("problem")}
Solution: {request.data.get("solution")}
Location: {location}
Category: {category}
Available budget: NPR {request.data.get("available_budget")}
Required investment: NPR {request.data.get("required_investment")}
Skills: {request.data.get("skills")}
Target customers: {request.data.get("target_customers")}
Stage: {request.data.get("stage")}

Hard rules:
- Analyze the submitted category exactly: {category}
- Analyze the submitted location exactly: {location}
- Do NOT force Agriculture/Food unless category is Agriculture / Food.
- Do NOT force Education unless category is Education.
- Do NOT return generic startup advice.
- Every output field must match the founder's problem, solution, category, location, budget, skills, and customers.
- Scores must be 0-100.
- required_investment must be greater than available_budget.
- seven_day_action_plan must be an array of strings only.
- risk_analysis fields must be: risk, level, mitigation.
- budget_breakdown fields must be: item, cost.
- Use NPR for costs.

Return this exact JSON structure:
{{
  "startup_name": "specific startup name",
  "one_line_pitch": "specific one-line pitch",
  "category": "{category}",
  "location": "{location}",
  "stage": "Idea",
  "problem": "specific problem",
  "solution": "specific solution",
  "required_investment": 150000,
  "available_budget": 25000,
  "use_of_funds": "specific use of funds",
  "target_customers": ["customer 1", "customer 2"],
  "scores": {{
    "feasibility_score": 80,
    "market_score": 75,
    "investment_readiness_score": 70,
    "impact_score": 85
  }},
  "revenue_model": {{
    "primary": "specific primary revenue model",
    "secondary": "specific secondary revenue model",
    "expected_monthly_revenue": "NPR range",
    "assumption": "specific revenue assumption"
  }},
  "risk_analysis": [
    {{
      "risk": "specific risk",
      "level": "Low|Medium|High",
      "mitigation": "specific mitigation"
    }}
  ],
  "budget_breakdown": [
    {{
      "item": "specific budget item",
      "cost": "NPR 10000"
    }}
  ],
  "sdg_impact": {{
    "primary_sdg": "SDG 8: Decent Work and Economic Growth",
    "impact_reason": "specific impact reason",
    "estimated_jobs_created": 3,
    "income_generation_level": "Low|Medium|High"
  }},
  "seven_day_action_plan": [
    "Day 1: specific task",
    "Day 2: specific task",
    "Day 3: specific task",
    "Day 4: specific task",
    "Day 5: specific task",
    "Day 6: specific task",
    "Day 7: specific task"
  ],
  "pitch_script": "specific founder pitch",
  "warnings": ["specific warning 1", "specific warning 2"]
}}
"""

        try:
            data = generate_json(prompt, realtime_research=False)
            data = _validate_analysis_payload(data, category, location)
            return Response(data, status=status.HTTP_200_OK)

        except GeminiServiceError as exc:
            return Response(
                {"detail": f"Gemini failed to generate complete startup analysis: {exc}"},
                status=status.HTTP_502_BAD_GATEWAY,
            )
