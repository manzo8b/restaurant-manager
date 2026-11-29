# QA v0.31 — Data Reliability & UX Assurance

- PASS: new registry allowed
- PASS: damaged registry guarded
- PASS: registry unchanged
- PASS: raw registry exact
- PASS: orphan included
- PASS: unrelated excluded
- PASS: valid registry can restore
- PASS: missing locale blocks restore
- PASS: invalid locale blocks restore
- PASS: two locale registry valid
- PASS: restore registry only
- PASS: valid saved
- PASS: invalid not written
- PASS: no misleading success
- PASS: quota preserves previous
- PASS: recovery saves
- PASS: recovery guard blocks write

17 focused model checks with mocked storage and validator. Syntax of changed scripts checked. Registry recovery never changes a locale archive; raw bundle includes only keys of this application, including orphaned locale keys, and preserves raw strings, not unsaved RAM. Valid registry restore requires all listed archives present/valid; no auto repair or portfolio restore. Save validation may temporarily reject incomplete input; warning stays visible and old durable state remains. No multi-tab concurrency guarantees. Browser download, actual quota and legacy migration not verified. Preview only.