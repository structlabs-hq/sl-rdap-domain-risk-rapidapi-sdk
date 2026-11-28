#!/usr/bin/env bash
# Client examples: Domain Registration Risk API (RapidAPI).
set -euo pipefail

: "${RAPIDAPI_KEY:?set RAPIDAPI_KEY to your RapidAPI application key}"
RAPIDAPI_HOST="${RAPIDAPI_HOST:-domain-registration-risk-api.p.rapidapi.com}"
BASE="https://${RAPIDAPI_HOST}"

hdr=(-H "X-RapidAPI-Key: ${RAPIDAPI_KEY}" -H "X-RapidAPI-Host: ${RAPIDAPI_HOST}")
json=(-H "Content-Type: application/json")

echo "== bootstrap sample =="
curl -sS "${hdr[@]}" "${BASE}/v1/tlds?limit=3"

echo
echo "== check one domain =="
curl -sS "${hdr[@]}" "${json[@]}" -X POST "${BASE}/v1/domain/check" \
  -d '{"domain":"google.com"}'

echo
echo "== check a batch =="
curl -sS "${hdr[@]}" "${json[@]}" -X POST "${BASE}/v1/domains/check" \
  -d '{"items":[{"id":"a","domain":"google.com"},{"id":"b","domain":"example.com"}]}'

echo
echo "== registration record only =="
curl -sS "${hdr[@]}" "${BASE}/v1/domain/google.com/record"
echo
