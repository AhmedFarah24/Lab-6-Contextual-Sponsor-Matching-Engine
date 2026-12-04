# Lab 6 - AI Collaboration Log

## ChatGPT
I used ChatGPT to help create the sponsor matching
engine, database queries, tests, and safe redirects.

## Gemini
Prompt:
Act as an adversarial tester for my contextual
sponsor matching engine. Generate edge cases involving
dates, ZIP codes, empty data, ties, unapproved sponsors,
and unsafe URLs. Do not propose user profiling.

## Accepted Suggestions
- Test campaign start and end dates.
- Reject incorrect placements.
- Prioritize exact ZIP matches over nearby matches.
- Block unsafe sponsor URLs.

## Rejected or Deferred Suggestions
I decided not to implement weighted rotation or
distance calculations because the current system
uses predefined ZIP codes and stable sponsor IDs.

## Verification
All 12 automated tests passed.
Unsafe URLs returned 400 Bad Request.
Inactive and unknown sponsors returned 403 Forbidden.
The production build completed successfully.
The package audit reported zero vulnerabilities.

## Commit
Commit reference will be recorded after pushing
the project to GitHub.
Implementation commit: 31b8ef1ae6ca8a42b447632aef66ba570344133e
