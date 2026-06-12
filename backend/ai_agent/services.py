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
        raise GeminiServiceError(f"No JSON found in Gemini response: {cleaned[:500]}")

    try:
        parsed = json.loads(cleaned[start : end + 1])
    except json.JSONDecodeError as exc:
        raise GeminiServiceError(f"Invalid Gemini JSON: {exc}") from exc

    if not isinstance(parsed, dict):
        raise GeminiServiceError("Gemini output must be a JSON object.")

    return parsed


def generate_json(prompt: str, *, realtime_research: bool = False) -> dict[str, Any]:
    api_key = getattr(settings, "GEMINI_API_KEY", None) or os.getenv("GEMINI_API_KEY")

    if not api_key:
        raise GeminiServiceError("GEMINI_API_KEY is missing.")

    client = genai.Client(api_key=api_key)

    tools = [types.Tool(google_search=types.GoogleSearch())] if realtime_research else None

    try:
        response = client.models.generate_content(
            model=getattr(settings, "GEMINI_MODEL", "gemini-2.5-flash-lite"),
            contents=prompt,
            config=types.GenerateContentConfig(
                temperature=1.0,
                top_p=0.95,
                tools=tools,
            ),
        )
    except Exception as exc:
        message = str(exc)

        if "429" in message or "RESOURCE_EXHAUSTED" in message:
            raise GeminiServiceError(
                "Gemini quota exhausted. Wait for quota reset, use another API key, or enable billing."
            ) from exc

        raise GeminiServiceError(f"Gemini request failed: {exc}") from exc

    text = getattr(response, "text", "")

    if not text:
        raise GeminiServiceError("Gemini returned empty response.")

    return _extract_json(text)
