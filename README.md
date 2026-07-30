# $5 USD Reward: Mexican RSS Feed for SASMEX

**Open bounty issue:** https://github.com/Vicentegg4212/sasmex-rss-bounty/issues/1

Public **$5 USD** reward for finding a Mexican RSS, Atom, CAP XML feed, or equivalent endpoint related to SASMEX, CIRES, or Mexican seismic alerts.

Base site: https://rss.sasmex.net/

## Reward

- Amount: **$5 USD** for one new, valid, verifiable source.
- Payment: Mexican bank transfer / SPEI or PayPal.
- Do not post bank details, CLABE, phone numbers, PayPal email, or personal payment data publicly. Payment is coordinated privately after the source is accepted.

## Known Routes

These routes already exist and do not count as new findings:

- https://rss.sasmex.net/api/v1/alerts/latest/
- https://rss.sasmex.net/api/v1/alerts/latest/cap/

Note: the current CAP feed advertises `https://rss.sasmex.net/sasmex.xml` as its self URL, but that route currently returns 404. That can be reported as a bug, but it does not count as a new source.

## What Counts

A valid source must meet these requirements:

- Public URL accessible without login, private tokens, or unauthorized access.
- Parseable content such as RSS, Atom, CAP XML, JSON feed, or another useful equivalent format.
- Clear relation to SASMEX, CIRES, Mexican seismic alerts, or public Mexican seismic event distribution.
- Not a duplicate of an already accepted source.
- Verifiable evidence: HTTP status, content-type, latest visible entry, and date/time.

## What Does Not Count

- Regular HTML pages without a detectable feed.
- Screenshots without a direct URL.
- Social media pages without a public, verifiable feed.
- Mirrors or URL parameters that return the same content as an already accepted source.
- Private, leaked, aggressively rate-limited, or unauthorized endpoints.

## How To Submit

Open an issue using this format:

```text
Name or alias:
Private contact:
Direct feed URL:
Source type: RSS / Atom / CAP XML / JSON feed / other
Relation to SASMEX, CIRES, or Mexican seismic alerts:
HTTP status:
Content-Type:
Latest visible entry:
Latest entry date/time:
Technical notes:
```

## Short Sharing Copy

Looking for a public Mexican RSS/Atom/CAP feed related to SASMEX, CIRES, or Mexican seismic alerts to improve https://rss.sasmex.net/.

I pay **$5 USD** for one new, valid, verifiable source. Payment by Mexican bank transfer/SPEI or PayPal. Do not post payment details publicly; payment is coordinated privately.

Required submission: direct URL, feed type, HTTP evidence, latest visible entry, and a short explanation of why it helps SASMEX/Mexican seismic alerts.
