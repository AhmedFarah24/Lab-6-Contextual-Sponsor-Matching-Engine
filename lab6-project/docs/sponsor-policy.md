# Lab 6 - Contextual Sponsor Matching Engine

Team A - Aster
Partners: Ahmed Farah and Charles Braden

## Eligibility Rules
Sponsors must be approved, active, within their
campaign dates, and match the placement and ZIP code.

## Tie-Breaking
Exact ZIP matches come first, followed by priority
and sponsor ID. This keeps the results consistent.

## Privacy
The system uses property ZIP codes, not personal
information or sensitive user characteristics.
Impression events are logged in the browser console.
No IP addresses are collected by the impression code.

## Security
Sponsor links are checked against approved database
records. Unsafe HTTP destinations are blocked.
The demo only allows HTTPS links to example.com.

## Database Performance
The query used a sequential scan.
Planning time: 0.336 ms.
Execution time: 0.982 ms.
Additional indexes were not needed for three records.

## Verification
All 12 matching tests passed.
The production build was successful.
The package audit reported zero vulnerabilities.

## Limitations
Sponsors are fictional test records.
Nearby ZIP codes are predefined, not calculated
using geographic distance.
Campaign dates are evaluated using UTC.
Development mode may duplicate impression logs.
Stable ID tie-breaking does not rotate sponsors.
