# Domain Registration Risk API — Client SDK & Examples

Client-only examples for the **Domain Registration Risk API** on RapidAPI.

- Hub page: https://rapidapi.com/MohitTripathi/api/domain-registration-risk-api
- Host: `domain-registration-risk-api.p.rapidapi.com`
- Rules version: `rdap-2026.11`
- Source: IANA RDAP bootstrap + the authoritative registry's RDAP service

This repository contains request examples only. It does not include the API implementation.

## Authentication

RapidAPI terminates auth and proxies to the origin. Send both headers:

| Header | Value |
|---|---|
| `X-RapidAPI-Key` | your RapidAPI application key |
| `X-RapidAPI-Host` | `domain-registration-risk-api.p.rapidapi.com` |

```bash
export RAPIDAPI_KEY="YOUR_RAPIDAPI_KEY"   # placeholder, never commit a real key
export RAPIDAPI_HOST="domain-registration-risk-api.p.rapidapi.com"
```

The origin also requires its gateway secret, but RapidAPI injects that for you. Do not send that origin secret from a client.

## Endpoints

| Method | Path | Purpose |
|---|---|---|
| POST | `/v1/domain/check` | Registration facts, score, grade and findings for one domain |
| POST | `/v1/domains/check` | 1–20 domains per billable request |
| GET | `/v1/domain/{domain}/record` | Normalized registration record, no score |
| GET | `/v1/tlds` | Bootstrap coverage (`?q=`, `?limit=1–1500`) |
| GET | `/v1/rules` | Score weights and grade table |

## Verified response (rules rdap-2026.11)

`POST /v1/domain/check` with `{"domain":"google.com"}` (trimmed):

```json
{
  "domain": "google.com",
  "source": {
    "registry": "verisign",
    "rdap_url": "https://rdap.verisign.com/com/v1/domain/google.com",
    "fallback_used": false
  },
  "cached": true,
  "registration": {
    "created_at": "1997-09-15T04:00:00.000Z",
    "age_days": 10666,
    "expires_at": "2028-09-14T04:00:00.000Z",
    "days_to_expiry": 655,
    "registrar": "MarkMonitor Inc.",
    "status": ["client-transfer-prohibited", "server-transfer-prohibited"],
    "nameservers": ["ns1.google.com", "ns2.google.com"],
    "dnssec_signed": false
  },
  "score": 8,
  "grade": "A",
  "verdict": "established",
  "findings": [
    {
      "id": "dnssec_absent",
      "points": 8,
      "severity": "low",
      "message": "No DNSSEC delegation."
    }
  ],
  "rules_version": "rdap-2026.11",
  "disclaimer": "Registration facts from the registry; not a reputation or safety verdict."
}
```

`score == sum(findings.points)` on every path. `source.rdap_url` is the registry record the answer came from.

## Freshness

`/v1/tlds` returns `built_at_utc` (content capture), `checked_at_utc` (last successful IANA check), `stale` and `meta.source_url`. A bootstrap whose latest check is older than 48 hours returns `503 STALE_FEED` for lookup routes; `/v1/rules` and `/health` stay available.

## Notes

- Registration facts, not a reputation or safety verdict.
- No WHOIS, no registrant PII beyond what the registry publishes.
- Per-domain results are cached for 6 hours; the response says `cached: true`.
- A domain that is not registered returns `404 DOMAIN_NOT_FOUND` with `registered: false`.

## Files

- `curl/examples.sh` — shell examples
- `python/sdk_example.py` — Python `requests` examples
- `node/sdk_example.mjs` — Node 18+ examples
- `n8n/workflow.json` — importable n8n workflow
