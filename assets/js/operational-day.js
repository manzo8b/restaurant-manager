'use strict';
(function(root){
const phases=[
['08:00','Apertura','Verifica locali, attrezzature, temperature e anomalie.'],
['10:00','Organizzazione','Controlla scorte, consegne, presenze e attività dovute.'],
['11:30','Briefing','Condividi prenotazioni, ranghi e criticità.'],
['12:00–15:00','Pranzo','Monitora domanda, coperti e capacità.'],
['15:00–18:00','Riesame','Verifica scorte, pause, preparazione e azioni correttive.'],
['19:00–23:00','Cena','Adegua il servizio alla capacità e alle condizioni di sicurezza.'],
['23:30','Chiusura','Riconcilia i dati e registra le priorità successive.']];
function plan(engine,state,day){if(!Number.isInteger(day)||day<1||day>42)throw Error('Giorno non valido');const item=engine.timeline(state)[day-1];return {day,week:item.week,event:item.event,eventPhase:item.phase,phases:phases.map(([time,title,task],index)=>({index,time,title,task}))}}
function initial(){return {version:1,actions:[]}}
function replay(raw,engine,state){const data=typeof raw==='string'?JSON.parse(raw):raw;if(!data||data.version!==1||!Array.isArray(data.actions)||data.actions.length>294)throw Error('Registro non valido');let out=initial();for(const a of data.actions)out=advance(out,engine,state,a.day,a.phase,a.outcome);return out}
const correctionSteps=['Isolamento simulato e prodotti coinvolti valutati secondo il piano','Causa individuata e intervento tecnico simulato completato','Verifica documentata simulata e condizioni di ripresa confermate dal referente'];
function canCorrect(log,state,day,phase){return Number.isInteger(day)&&day>=22&&day<42&&phase===4&&state.history.some(h=>h.eventId==='cold'&&h.choiceId==='serve')&&!log.actions.some(a=>a.outcome==='corrected')}
function correctionDay(log){return log.actions.find(a=>a.outcome==='corrected')?.day??null}
function advance(log,engine,state,day,phase,outcome){const next=log.actions.length,expectedDay=Math.floor(next/7)+1,expectedPhase=next%7;if(day!==expectedDay||phase!==expectedPhase||day>42)throw Error('Completa le fasi in ordine');if(!['reviewed','issue','corrected'].includes(outcome))throw Error('Esito non valido');if(outcome==='corrected'&&!canCorrect(log,state,day,phase))throw Error('Riesame correttivo non disponibile');const item=engine.timeline(state)[day-1];const gate={'Apertura':2,'Servizio':3,'Chiusura':6}[item.phase];if(item.event&&item.status!=='done'&&phase>=gate)throw Error('Risolvi prima l’evento decisionale della giornata');return {version:1,actions:[...log.actions,{day,phase,outcome}]}}
function summary(log){const done=log.actions.length;return {completedDays:Math.floor(done/7),day:done===294?null:Math.floor(done/7)+1,phase:done===294?null:done%7,issues:log.actions.filter(a=>a.outcome==='issue').length}}
const api={plan,initial,replay,advance,summary,canCorrect,correctionDay,correctionSteps:()=>correctionSteps.slice()};if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.OperationalDay=api;
})(typeof globalThis!=='undefined'?globalThis:this);