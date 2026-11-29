# QA v0.32 — Unified Experience

- PASS: eight areas
- PASS: all priorities routed
- PASS: crew direct
- PASS: facility direct
- PASS: food direct
- PASS: finance direct
- PASS: decision direct
- PASS: history direct
- PASS: legacy not routed
- PASS: default overview visible
- PASS: other area hidden
- PASS: selected area visible
- PASS: reset returns overview
- PASS: legacy warning
- PASS: report access

15 model/markup tests; changed-script syntax PASS. Browser smoke adapted, not executed. No state schema migration or records removed. Scenario navigation only; residual duplicate lab records remain separate.

v0.32.1 — 12 additional integration/markup checks: all eight area wrappers; only overview initially visible; unique scenario IDs; admin review present; no duplicate crew review controls; all cockpit targets mapped; all cockpit targets exist; admin review directly accessible; opening target present; crew selection retained on re-render; reset returns overview; single report navigation. Duplicate team/break overview cards removed (derived from plan); manual administration review moved to administration, remaining operational reviews kept near calendar. Existing state fields retained. Top navigation shortened. Scenario area preserved across rerender and reset on locale/day/home. No data migration. Browser smoke syntax only; actual DOM focus, mobile and print need testing.