from __future__ import annotations

import json
from datetime import datetime, timezone
from pathlib import Path
from typing import Any

from flask import Flask, jsonify, request

from data import (
    HIGHLIGHTS_DATA,
    PROFILE_DATA,
    PROJECTS_DATA,
    SKILLS_DATA,
    STATS_DATA,
    TESTIMONIALS_DATA,
)

BASE_DIR = Path(__file__).resolve().parent
MESSAGES_FILE = BASE_DIR / "messages.json"

app = Flask(__name__)


@app.after_request
def add_cors_headers(response):
    response.headers["Access-Control-Allow-Origin"] = "*"
    response.headers["Access-Control-Allow-Headers"] = "Content-Type"
    response.headers["Access-Control-Allow-Methods"] = "GET, POST, OPTIONS"
    return response


@app.get("/api/health")
def health():
    return jsonify({"status": "ok", "service": "resume-backend"})


@app.get("/api/profile")
def profile():
    return jsonify(PROFILE_DATA)


@app.get("/api/skills")
def skills():
    return jsonify({"items": SKILLS_DATA})


@app.get("/api/projects")
def projects():
    return jsonify({"items": PROJECTS_DATA})


@app.get("/api/testimonials")
def testimonials():
    return jsonify({"items": TESTIMONIALS_DATA})


@app.get("/api/stats")
def stats():
    return jsonify(STATS_DATA)


@app.get("/api/highlights")
def highlights():
    return jsonify({"items": HIGHLIGHTS_DATA})


@app.get("/api/dashboard")
def dashboard():
    return jsonify(
        {
            "profile": PROFILE_DATA,
            "skills": SKILLS_DATA,
            "projects": PROJECTS_DATA,
            "testimonials": TESTIMONIALS_DATA,
            "stats": STATS_DATA,
            "highlights": HIGHLIGHTS_DATA,
        }
    )


@app.post("/api/contact")
def save_contact():
    payload: dict[str, Any] = request.get_json(silent=True) or {}
    name = str(payload.get("name", "")).strip()
    email = str(payload.get("email", "")).strip()
    message = str(payload.get("message", "")).strip()

    if not name or not email or not message:
        return jsonify({"error": "name, email and message are required"}), 400
    if "@" not in email or "." not in email:
        return jsonify({"error": "enter a valid email address"}), 400

    entry = {
        "name": name,
        "email": email,
        "message": message,
        "created_at": datetime.now(timezone.utc).isoformat(),
    }

    existing = []
    if MESSAGES_FILE.exists():
        try:
            existing = json.loads(MESSAGES_FILE.read_text(encoding="utf-8"))
        except json.JSONDecodeError:
            existing = []

    existing.append(entry)
    MESSAGES_FILE.write_text(json.dumps(existing, indent=2), encoding="utf-8")
    return jsonify({"message": "saved", "total_messages": len(existing)}), 201


if __name__ == "__main__":
    app.run(host="127.0.0.1", port=5000, debug=True)
