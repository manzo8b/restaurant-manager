'use strict';
// Sprint 9.3.1 — deterministic training engine, separate from operational records.
(function(root){
const VERSION=1;
const events=[
{id:'staff',week:1,title:'Assenza prima del servizio',description:'Un cameriere è assente. Rivaluta la capacità prima di aprire.',choices:[['replan','Riorganizza ranghi e briefing',-0,4,0,2,'Verifica carichi e capacità effettiva.'],['limit','Limita i coperti',-120,2,-2,3,'Riduci la domanda per proteggere il servizio.'],['ignore','Non modificare il piano',0,-12,-8,-4,'Il sovraccarico può compromettere servizio e sicurezza.']]},
{id:'supplier',week:1,title:'Consegna in ritardo',description:'Il fornitore segnala un ritardo prima del servizio.',choices:[['replace','Fornitore alternativo qualificato',-180,3,2,0,'Verifica tracciabilità e condizioni della merce.'],['menu','Menu ridotto con scorte verificate',0,-2,-3,2,'Aggiorna disponibilità e informazioni allergeni.'],['wait','Attendi senza piano alternativo',0,-15,-10,-2,'Predisponi un piano prima del servizio.']]},
{id:'briefing',week:2,title:'Conflitto nella squadra',description:'Due collaboratori segnalano un conflitto sui compiti.',choices:[['listen','Ascolta e chiarisci responsabilità',0,5,2,1,'Definisci responsabilità e verifica il seguito.'],['ignore','Ignora il conflitto',0,-10,-3,0,'Il problema può ripresentarsi durante il servizio.']]},
{id:'cash',week:3,title:'Differenza di cassa',description:'Il conteggio non coincide con il riepilogo.',choices:[['verify','Riconcilia e documenta la differenza',0,2,0,3,'Verifica documenti e conserva evidenza.'],['force','Modifica il conteggio per farlo coincidere',0,-4,0,-12,'Non alterare le registrazioni: documenta la discrepanza.']]},
{id:'cold',week:4,title:'Anomalia della refrigerazione',description:'Una verifica rileva una temperatura anomala.',choices:[['stop','Isola prodotti e valuta sicurezza prima dell’uso',-150,-2,0,5,'Non usare prodotti non verificati; applica il piano di autocontrollo.'],['serve','Continua a usare i prodotti senza verifica',0,-10,-8,-40,'Scelta non accettabile: interrompere l’uso e verificare.']]},
{id:'rush',week:5,title:'Domanda superiore alla capacità',description:'Arrivano più clienti del previsto.',choices:[['limit','Gestisci attese e limita le ammissioni',0,4,2,3,'Allinea domanda, squadra e capacità.'],['accept','Accetta tutti senza verifica',0,-15,-12,-8,'La capacità non può essere ignorata.']]},
{id:'review',week:6,title:'Riesame della gestione',description:'La proprietà richiede un rapporto sulle criticità.',choices:[['report','Presenta evidenze, azioni e limiti',0,5,2,2,'Distingui fatti, stime e azioni da verificare.'],['hide','Ometti le criticità',0,-5,-5,-10,'Un rapporto incompleto impedisce il miglioramento.']]}
];
// Calendar uses synthetic training days, not actual opening dates.
const schedule=[{day:1,phase:'Apertura',area:'crew'},{day:2,phase:'Apertura',area:'facility'},{day:8,phase:'Servizio',area:'crew'},{day:15,phase:'Chiusura',area:'admin'},{day:22,phase:'Apertura',area:'safety'},{day:29,phase:'Servizio',area:'decision'},{day:42,phase:'Chiusura',area:'close'}];
function timeline(state){return Array.from({length:42},(_,i)=>{const day=i+1,idx=schedule.findIndex(x=>x.day===day);return {day,week:Math.ceil(day/7),event:idx<0?null:events[idx].title,phase:idx<0?'Studio e riesame':schedule[idx].phase,area:idx<0?null:schedule[idx].area,status:idx<0?'study':idx<state.index?'done':idx===state.index?'current':'pending'}})}
function reports(state){let prev=initial();const daily=state.history.map((h,i)=>{const next=apply(prev,h.eventId,h.choiceId),entry={...schedule[i],week:events[i].week,event:events[i].title,choice:h.choiceId,feedback:h.feedback,deltaCash:next.cash-prev.cash,efficiency:next.efficiency,satisfaction:next.satisfaction,safety:next.safety};prev=next;return entry});const weekly=Array.from({length:6},(_,i)=>{const rows=daily.filter(x=>x.week===i+1),last=rows.at(-1);return {week:i+1,completed:rows.length,total:events.filter(e=>e.week===i+1).length,deltaCash:rows.reduce((n,x)=>n+x.deltaCash,0),closing:last?{efficiency:last.efficiency,satisfaction:last.satisfaction,safety:last.safety}:null}});return {daily,weekly}}
const clamp=n=>Math.max(0,Math.min(100,n));
function initial(){return {version:VERSION,cash:15000,efficiency:85,satisfaction:90,safety:95,index:0,history:[]}}
function apply(state,eventId,choiceId){
 const event=events[state.index];
 if(!event||event.id!==eventId)throw Error('Evento non disponibile');
 const c=event.choices.find(x=>x[0]===choiceId);if(!c)throw Error('Decisione sconosciuta');
 return {...state,cash:state.cash+c[2],efficiency:clamp(state.efficiency+c[3]),satisfaction:clamp(state.satisfaction+c[4]),safety:clamp(state.safety+c[5]),index:state.index+1,history:[...state.history,{eventId,choiceId,feedback:c[6]}]};
}
function restore(raw){const data=JSON.parse(raw);if(data.version!==VERSION||!Array.isArray(data.history)||data.history.length>events.length)throw Error('Sessione non valida');return data.history.reduce((s,h)=>apply(s,h.eventId,h.choiceId),initial());}
const api={initial,apply,restore,timeline,reports,events:()=>JSON.parse(JSON.stringify(events)),version:VERSION};
if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.DynamicRestaurant=api;
})(typeof globalThis!=='undefined'?globalThis:this);
