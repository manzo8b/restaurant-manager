# QA v0.21 — International Working Time Intelligence

Ricognizione 28/11/2026: D.Lgs. 66/2003 artt. 7–8 (10 min in difetto di disciplina collettiva, 11 h); Estatuto art. 34.3–4 (15 min giornata continuata oltre 6 h, 12 h); GB regs. 10/12, NI regs. 12/14 (20 min oltre 6 h, 11 h). Fonti ufficiali collegate; direttiva UE 2003/88 artt. 3–4 non applicata automaticamente a UK. Screening adulti: pause confrontate con minuti netti, fascia oltre 6 h ma netto <=6 h segnalata da verificare. Nessuna certificazione. Limiti: minori, deroghe, contratti, pause pagate, riposo settimanale, lavoro esterno/notturno, DST, turni spezzati non validati. Parametro riposo esplicito, non riduce valori esistenti maggiori. Cambi pausa interni al turno; proposta euristica, non attesta esecuzione. JSON calendario include audit. Scenario 01 offre accesso al laboratorio dello stesso locale ma non integra i suoi dati. Test modello puro:
- PASS: territorio ignoto
- PASS: IT 10 minuti
- PASS: ES 15 minuti
- PASS: GB 20 minuti
- PASS: Galles
- PASS: Scozia
- PASS: NI fonte separata
- PASS: 6 ore esatte senza pausa
- PASS: 6 ore e 1
- PASS: computo da chiarire
- PASS: riposo 11.5 IT
- PASS: riposo 11.5 ES
- PASS: riposo esatto ES
- PASS: config insufficiente
- PASS: config adeguata
- PASS: scopertura
- PASS: pausa non coperta
- PASS: pausa sul confine
- PASS: pausa interna coperta
- PASS: turni spezzati da verificare
- PASS: dato invalido

Totale 21. Sintassi verificata; browser, persistenza, download e deployment da collaudare.
