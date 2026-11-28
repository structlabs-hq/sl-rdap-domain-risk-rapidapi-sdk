"""Client example: Domain Registration Risk API (RapidAPI).

Dependency: requests (pip install requests)
Set RAPIDAPI_KEY in the environment. Never commit a real key.
"""

import os
import sys

import requests

HOST = os.environ.get(
    "RAPIDAPI_HOST", "domain-registration-risk-api.p.rapidapi.com"
)
BASE = f"https://{HOST}"
KEY = os.environ.get("RAPIDAPI_KEY")

if not KEY:
    sys.exit("set RAPIDAPI_KEY to your RapidAPI application key")

session = requests.Session()
session.headers.update({"X-RapidAPI-Key": KEY, "X-RapidAPI-Host": HOST})


def get(path):
    r = session.get(f"{BASE}{path}", timeout=30)
    r.raise_for_status()
    return r.json()


def post(path, payload):
    r = session.post(f"{BASE}{path}", json=payload, timeout=60)
    r.raise_for_status()
    return r.json()


def main():
    boot = get("/v1/tlds?limit=3")
    print("bootstrap:", boot["built_at_utc"], "tlds:", boot["count"], "stale:", boot["stale"])

    one = post("/v1/domain/check", {"domain": "google.com"})
    print(
        "google.com:",
        "age_days:",
        one["registration"]["age_days"],
        "score:",
        one["score"],
        "grade:",
        one["grade"],
        "registry:",
        one["source"]["registry"],
    )

    batch = post(
        "/v1/domains/check",
        {
            "items": [
                {"id": "a", "domain": "google.com"},
                {"id": "b", "domain": "example.com"},
            ]
        },
    )
    for row in batch["results"]:
        print(row["id"], "ok:", row["ok"], "score:", row.get("score"), "grade:", row.get("grade"))

    record = get("/v1/domain/google.com/record")
    print("record:", record["domain"], "registrar:", record["registrar"])


if __name__ == "__main__":
    main()
