# Found sources — SASMEX feed discovery (2026-08-29)

Two new, verifiable sources related to SASMEX/CIRES Mexican seismic
alerts. Both verified live on 2026-08-29. Neither appears in the README
"Known Routes" list.

## Source 1: Full alert history API (new, live)

**URL:** https://rss.sasmex.net/api/v1/alerts/

- HTTP status: 200
- Content-type: application/json
- Format: JSON, paginated (alerts, count, next, prev)
- Latest entry: 2026-08-29T05:01:16 (alert id 20260829050116, region
  41208, states [41]) — verified live same day
- Relation: official SASMEX/CIRES alert feed endpoint, same service as
  the known /api/v1/alerts/latest/ and /api/v1/alerts/latest/cap/ routes,
  but returns the full historical alert list with pagination
- Not listed in README known routes; discovered by probing the API
  surface beyond the two documented endpoints

## Source 2: Legacy CIRES Atom feed (official, dormant)

**URL:** https://sasmex.net/rss/sasmex.xml

- HTTP status: 200
- Content-type: text/xml
- Format: Atom (xml:lang es-MX, GeoRSS namespace)
- Feed metadata: title "SASMEX-Cires Rss Feed", author "Cires A.C."
  (infoCAP@cires-ac.mx), official logo/icon
- Last updated: 2023-06-20T22:18:35Z (feed is dormant; no items since)
- Discovery: www.sasmex.net contains a meta-refresh redirect to
  https://sasmex.net/rss/, which is an open directory listing exposing:
  - sasmex.xml (717 bytes, current)
  - sasmex.xm.old (7.1 KB, archive, updated 2022-12-17)
  - sasmex_test.xml (33 KB, historical items e.g. "Sismo Fuerte en
    Oaxaca" 28 Jun 2015)
- Internet Archive confirms the /rss/ directory has been live and
  returning 200 since 2022-12-20 (9+ captures)
- Distinct from the rss.sasmex.net infrastructure (different domain,
  different files) — not a duplicate of the known routes

## Verification evidence

| Source | Status | Content-type | Latest entry | Date verified |
|---|---|---|---|---|
| /api/v1/alerts/ | 200 | application/json | 2026-08-29T05:01:16 | 2026-08-29 |
| sasmex.net/rss/sasmex.xml | 200 | text/xml | 2023-06-20 (feed updated) | 2026-08-29 |
