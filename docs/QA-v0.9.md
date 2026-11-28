# QA v0.9 — Smart Workforce Scheduler

Generatore euristico deterministico a quattro ordinamenti. Vincoli: ruolo, fascia, disponibilità ricorrente o eccezione per data, un turno al giorno, limite per settimana civile, riposo fra turni nel periodo. Obiettivi morbidi: ore proporzionali e preferenza fascia. Fabbisogno ricorrente settimanale. Non verifica CCNL, riposi ai confini del periodo, ore fuori periodo, turni notturni o spezzati. Il limite ore non viene prorato nelle settimane parziali; obiettivo sì. Nessun uso di nomi reali.

## Test unitari
- PASS: 72026-11-30 length
- PASS: 72026-11-30 slots
- PASS: 72026-11-30 max
- PASS: 72026-11-30 no overlaps/rest
- PASS: 72026-11-30 availability
- PASS: 142026-11-30 length
- PASS: 142026-11-30 slots
- PASS: 142026-11-30 max
- PASS: 142026-11-30 no overlaps/rest
- PASS: 142026-11-30 availability
- PASS: month2026-12-01 length
- PASS: month2026-12-01 slots
- PASS: month2026-12-01 max
- PASS: month2026-12-01 no overlaps/rest
- PASS: month2026-12-01 availability
- PASS: month2028-02-01 length
- PASS: month2028-02-01 slots
- PASS: month2028-02-01 max
- PASS: month2028-02-01 no overlaps/rest
- PASS: month2028-02-01 availability
- PASS: month2027-02-01 length
- PASS: month2027-02-01 slots
- PASS: month2027-02-01 max
- PASS: month2027-02-01 no overlaps/rest
- PASS: month2027-02-01 availability
- PASS: valid schema
- PASS: empty team
- PASS: invalid Monday
- PASS: invalid month start
- PASS: invalid midnight
- PASS: invalid target
- PASS: date-specific absence
- PASS: duplicate exception
- PASS: deterministic
- PASS: role match

Totale 35. Test sul motore puro, non browser. Integrazione e compatibilità strutturale verificate via patch; import, CSV, stampa, storage e browser da collaudare. Nessuna promessa di soluzione ottima.
