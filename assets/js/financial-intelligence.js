'use strict';
// Financial training model; all monetary calculations in integer euro cents.
// Simplifying assumptions: net amounts, no VAT, all expenses paid immediately,
// cash sales collected same day, POS sales settled next simulated day.
(function(root){
const sum=(rows,key)=>rows.reduce((n,r)=>n+r[key],0);
function model(state,ops,engine){
 const count=Math.floor(ops.actions.length/7), decisions=engine.reports(state).daily;
 let liquidity=1500000,receivable=0,previous={efficiency:85,satisfaction:90,safety:95};
 const days=[];
 for(let day=1;day<=count;day++){
  const event=decisions.find(r=>r.day===day),openingLiquidity=liquidity,openingReceivable=receivable;
  const closing=event?{efficiency:event.efficiency,satisfaction:event.satisfaction,safety:event.safety}:previous;
  const service=event&&event.phase==='Chiusura'?previous:closing;
  const issues=ops.actions.filter(a=>a.day===day&&a.outcome==='issue').length;
  const correction=ops.actions.find(a=>a.outcome==='corrected');
  const safety=Math.min(100,service.safety+(correction&&correction.day<day?40:0));
  const demand=48+(day%5)*6,capacity=Math.floor(60*service.efficiency/100),served=safety<70?0:Math.min(demand,capacity);
  const hours=[12,13,14,19,20,21],weights=[15,20,10,15,25,15];let remaining=served;
  const hourly=hours.map((hour,i)=>{const guests=i===5?remaining:Math.floor(served*weights[i]/100);remaining-=guests;return {hour,guests,revenue:guests*3000}});
  const revenue=sum(hourly,'revenue'),food=served*750,beverage=served*150,labour=42000,overhead=18000,decisionCost=(event?-event.deltaCash*100:0)+(correction?.day===day?15000:0);
  const expenses=food+beverage+labour+overhead+decisionCost,result=revenue-expenses;
  const cashSales=Math.floor(revenue*30/100),posSales=revenue-cashSales,posSettlement=openingReceivable,collections=cashSales+posSettlement;
  receivable=posSales;liquidity=openingLiquidity+collections-expenses;
  const ledger=[{account:'Ricavi vendite',amount:revenue},{account:'Materie prime',amount:-food},{account:'Bevande',amount:-beverage},{account:'Personale',amount:-labour},{account:'Altri costi',amount:-overhead},{account:'Costi da decisioni',amount:-decisionCost}];
  days.push({day,week:Math.ceil(day/7),issues,demand,capacity,served,serviceBlocked:safety<70,safety,correctiveReview:correction?.day===day,correctionEffective:!!correction&&correction.day<day,hourly,revenue,food,beverage,labour,overhead,decisionCost,expenses,result,cashSales,posSales,posSettlement,collections,openingLiquidity,closingLiquidity:liquidity,openingReceivable,closingReceivable:receivable,averageTicket:served?revenue/served:null,foodPct:revenue?food/revenue*100:null,beveragePct:revenue?beverage/revenue*100:null,labourPct:revenue?labour/revenue*100:null,marginPct:revenue?result/revenue*100:null,ledger});
  previous=closing;
 }
 const totals=Object.fromEntries(['served','revenue','food','beverage','labour','overhead','decisionCost','expenses','result','cashSales','posSales','posSettlement','collections'].map(k=>[k,sum(days,k)]));
 totals.closingLiquidity=liquidity;totals.closingReceivable=receivable;
 const weekly=Array.from({length:6},(_,i)=>{const rows=days.filter(r=>r.week===i+1);return {week:i+1,days:rows.length,revenue:sum(rows,'revenue'),result:sum(rows,'result'),collections:sum(rows,'collections'),closingLiquidity:rows.length?rows.at(-1).closingLiquidity:null}});
 return {currency:'EUR',unit:'cent',assumptions:'Net amounts; VAT excluded; all costs paid immediately; POS settled following simulated day; corrective review adds EUR 150 simulated cost and restores up to 40 safety points from the following day only; outcomes illustrative, not accounting advice.',days,weekly,totals};
}
function reconcile(row){return row.revenue===row.cashSales+row.posSales&&row.collections===row.cashSales+row.posSettlement&&row.closingLiquidity===row.openingLiquidity+row.collections-row.expenses&&row.closingReceivable===row.openingReceivable+row.posSales-row.posSettlement&&row.result===sum(row.ledger,'amount')&&row.revenue===sum(row.hourly,'revenue')&&row.served===sum(row.hourly,'guests')}
const api={model,reconcile};if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.FinancialIntelligence=api;
})(typeof globalThis!=='undefined'?globalThis:this);