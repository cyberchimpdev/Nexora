from __future__ import annotations

import json
import os
import re
from typing import Any

from django.conf import settings
from google import genai
from google.genai import types


class GeminiServiceError(Exception):
    pass


def _extract_json(text: str) -> dict[str, Any]:
    cleaned = re.sub(r"```json|```", "", text or "").strip()

    start = cleaned.find("{")
    end = cleaned.rfind("}")

    if start == -1 or end == -1:
        raise GeminiServiceError("Gemini response did not contain valid JSON.")

    try:
        parsed = json.loads(cleaned[start : end + 1])
    except json.JSONDecodeError as exc:
        raise GeminiServiceError("Failed to parse Gemini JSON output.") from exc

    if not isinstance(parsed, dict):
        raise GeminiServiceError("Gemini output must be a JSON object.")

    return parsed


def generate_json(prompt: str, *, realtime_research: bool = False) -> dict[str, Any]:
    api_key = getattr(settings, "GEMINI_API_KEY", None) or os.getenv("GEMINI_API_KEY")

    if not api_key:
        raise GeminiServiceError("GEMINI_API_KEY is missing.")

    client = genai.Client(api_key=api_key)

    tools = None
    if realtime_research:
        tools = [types.Tool(google_search=types.GoogleSearch())]

    try:
        response = client.models.generate_content(
            model=getattr(settings, "GEMINI_MODEL", "gemini-2.5-flash"),
            contents=prompt,
            config=types.GenerateContentConfig(
                temperature=0.85,
                tools=tools,
            ),
        )
    except Exception as exc:
        raise GeminiServiceError("Gemini request failed.") from exc

    text = getattr(response, "text", "")

    if not text:
        raise GeminiServiceError("Gemini returned empty response.")

    return _extract_json(text)
