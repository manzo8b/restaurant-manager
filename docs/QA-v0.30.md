# QA v0.30.2 — Stabilization & Quality Engineering

## Scope
Design v0.22 preserved. No new business module. Performance v0.29.1 inherited from preview. Scenario clock explicit, monotonic within the day, reset on day advance; no default hour invented for legacy backups. GO/LIMIT blocked until clock set, opening at or before clock, existing crew/food/event gates and essential pre-service obligations. Ordinary timed tasks due only at or after their time, arrears persist, unspecified time conservative. Known open facility anomalies block GO/LIMIT even if scheduled later. Closing cleaning cannot be recorded executed before its planned time by new UI; logs and reviews carry simulated clock, legacy date-only logs remain readable. Clock is not real time, no new event generator.

## Data protection
Snapshot validation now checks JSON, date sequence, day number, core schema, archived event count, embedded daily report. Unvalidated startup archive protected, no autosave or edits, export raw original, explicit restore; write before state swap. Reset and import write before state swap. Existing invalid archives require recovery; no automated repair. Successful explicit restore replaces original (export first); no silent deletion. Laboratory snapshots exclude BA going forward. Previous snapshots unchanged. Existing quota/60-day/30k snapshot limits remain.

## Tests performed
28 model/integration regression checks on v0.30 (temporal gates, legacy clock, snapshot/date/report integrity, history, dashboard). 11 recovery checks using actual startup/recovery/save source with mocked validator and localStorage. 9 chronology tests on v0.30.1. Final regression rerun on v0.30.2: 19 model/markup and 11 recovery checks; overlaps previous tests (not additive coverage).

- PASS: start action directs to date
- PASS: clock action precedes routine checks
- PASS: baseline modeled GO
- PASS: future opening not allowed
- PASS: future clean does not block GO
- PASS: future clean does not block LIMIT
- PASS: due clean blocks LIMIT
- PASS: critical still blocks
- PASS: early final cleaning rejected
- PASS: known anomaly before scheduled time blocks
- PASS: STOP always allowed
- PASS: review chronology
- PASS: next day blank clock and report
- PASS: overdue persists
- PASS: performance archive intact
- PASS: invalid JSON rejected
- PASS: wrong date rejected
- PASS: invalid embedded report rejected
- PASS: legacy clock optional
- PASS: invalid JSON quarantine
- PASS: autosave never overwrites
- PASS: recovery view explicit
- PASS: raw exact export
- PASS: failed restore keeps original
- PASS: valid restore atomic
- PASS: invalid schema preserved
- PASS: normal startup
- PASS: unreadable storage protected
- PASS: no write after read denied
- PASS: new locale not quarantined

Persistent suite: `node tests/stabilization.cjs`; includes all-module syntax on a local clone, but that full concatenation was NOT executed in this session. Final targeted model/recovery suite executed from fetched code with stubs. Browser, accessibility, actual storage quota, restore with real legacy backups, PDF/CSV and cross-browser UAT remain unverified. No legal certification. Do not publish v1.0; branch preview only until migration and browser checks.
