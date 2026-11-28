# QA v0.14 — Presidio operativo e agenda

Dati fittizi. Apertura con autorizzazione ordinaria/temporanea dichiarata, riferimento, chiavi, presenza ed evidenza. Turni importati non attestano presenze. Proposta pause a intervalli di 5 minuti, cambio libero e idoneo per stesso ruolo, priorità a minor flusso previsto; non ottimo globale, nessuna verifica CCNL. Pulizia prima/durante/fine servizio con evidenze. Agenda per singola data, ricorrenza settimanale o N giorni; frequenze da configurare, nessun calendario rifiuti reale o frequenza macchina inventata. Riferimento igiene: Reg. CE 852/2004; istruzioni specifiche del modello per manutenzione. Giornata nuova svuota presidio, conserva agenda; lacune passano nel registro pregresso. Nessun aggiornamento automatico delle dichiarazioni GO/chiusura dai nuovi pannelli. Test unitari del modello puro:
- PASS: schema nuovo
- PASS: assenza mandato
- PASS: apertura documentata
- PASS: assenza
- PASS: sostituto temporaneo valido
- PASS: delega scaduta
- PASS: copertura
- PASS: assenza cambi
- PASS: fascia minor flusso
- PASS: nessuna sovrapposizione cambi
- PASS: persona occupata
- PASS: ruolo diverso
- PASS: assenza scoperta
- PASS: doppia postazione
- PASS: direttore esplicito
- PASS: finestra pausa
- PASS: pulizia senza evidenze
- PASS: pulizia documentata
- PASS: agenda valida
- PASS: settimanale
- PASS: singola consegna
- PASS: intervallo manutenzione
- PASS: frequenza non configurata
- PASS: nessuna scadenza precedente
- PASS: risultato senza evidenza non valido

Totale 25. Sintassi JavaScript verificata. Browser, backup, rendering e deployment da collaudare.

Rifinitura: pulsante di aggiornamento dell'agenda dopo modifiche alla configurazione, accesso al presidio dal registro priorità e riferimento al produttore. Le categorie di priorità sono aggiunte al modello precedente; non costituiscono nuove condizioni automatiche di GO. Verifica sintattica, non browser.
