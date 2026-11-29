# International Quality Assurance — v0.34.5
## Scope and actual checks
- 24/24 logical checks executed against repository JavaScript modules using a JavaScript assertion harness (not native Node CI).
- 288 decision paths covered by existing model tests; 294 operational phases exercised.
- Inline simulator script parsed successfully.
- Unified session v2 validates/replays state and operational log, reads legacy keys without deleting them, rejects invalid imports before writing and supports protected recovery/export.
- Closing-phase decisions no longer modify the same day's earlier service capacity in financial and twin models.
- Working-time rule lookup maps LAZ and ROM to Italian national rules; crew validation accepts those scopes. These changes received syntax checks; full integration remains to be tested.
## Institutional document checks
- Agreement 59/CSR, 17 April 2025: https://www.gazzettaufficiale.it/atto/serie_generale/caricaDettaglioAtto/originario?atto.codiceRedazionale=25A03080&atto.dataPubblicazioneGazzetta=2025-05-24
- Legislative decree 27/2021: https://www.gazzettaufficiale.it/eli/id/2021/03/11/21G00034/SG
- Lazio regional law 22/2019: https://www.consiglio.regione.lazio.it/consiglio-regionale/?id=9373&sv=vigente&vw=leggiregionalidettaglio
- Rome food and beverage service: https://www.comune.roma.it/web/it/scheda-servizi.page?contentId=INF41838
- Rome regulations index: https://www.comune.roma.it/web/it/amministrazione-trasparente-elenco-regolamenti-di-roma-capitale.page
Document existence and reference checks only: no comprehensive validity/applicability audit or certification.
## Open release gates
Native Node and browser regression; real responsive/accessibility/keyboard/print testing; manual chapter-by-chapter mapping; structured evidence and instructor assessment; full legal review; synthetic model limitations; review of data retention and export UX. Production unchanged.