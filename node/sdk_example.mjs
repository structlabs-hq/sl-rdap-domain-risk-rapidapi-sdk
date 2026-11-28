// Client example: Domain Registration Risk API (RapidAPI).
// Node 18+ (global fetch). Run: RAPIDAPI_KEY=... node sdk_example.mjs

const HOST =
  process.env.RAPIDAPI_HOST ?? "domain-registration-risk-api.p.rapidapi.com";
const BASE = `https://${HOST}`;
const KEY = process.env.RAPIDAPI_KEY;

if (!KEY) {
  console.error("set RAPIDAPI_KEY to your RapidAPI application key");
  process.exit(1);
}

const HEADERS = {
  "X-RapidAPI-Key": KEY,
  "X-RapidAPI-Host": HOST,
  "Content-Type": "application/json",
};

async function request(path, init = {}) {
  const res = await fetch(`${BASE}${path}`, {
    ...init,
    headers: { ...HEADERS, ...(init.headers ?? {}) },
  });
  const body = await res.json();
  if (!res.ok) {
    throw new Error(
      `${res.status} ${body?.error?.code ?? "ERROR"}: ${body?.error?.message ?? ""}`,
    );
  }
  return body;
}

const get = (path) => request(path);
const post = (path, payload) =>
  request(path, { method: "POST", body: JSON.stringify(payload) });

const boot = await get("/v1/tlds?limit=3");
console.log(
  "bootstrap:",
  boot.built_at_utc,
  "tlds:",
  boot.count,
  "stale:",
  boot.stale,
);

const one = await post("/v1/domain/check", { domain: "google.com" });
console.log(
  "google.com:",
  "age_days:",
  one.registration.age_days,
  "score:",
  one.score,
  "grade:",
  one.grade,
  "registry:",
  one.source.registry,
);

const batch = await post("/v1/domains/check", {
  items: [
    { id: "a", domain: "google.com" },
    { id: "b", domain: "example.com" },
  ],
});
for (const row of batch.results) {
  console.log(row.id, "ok:", row.ok, "| score:", row.score ?? null, "| grade:", row.grade ?? null);
}

const record = await get("/v1/domain/google.com/record");
console.log("record:", record.domain, "| registrar:", record.registrar);
