'use strict';
(function(root){
function model(state,engine){
const reports=engine.reports(state);let previous=engine.initial();const rows=reports.daily.map((r,i)=>{
const service=r.phase==='Chiusura'?previous:r;previous=r;
const demand=48+(r.day%5)*6, capacity=Math.floor(60*service.efficiency/100), served=service.safety<70?0:Math.min(demand,capacity);
const revenue=served*30, food=served*9, labour=420, overhead=180;
const hours=[12,13,14,19,20,21],weights=[15,20,10,15,25,15];let remaining=served;
const hourly=hours.map((hour,j)=>{const guests=j===5?remaining:Math.floor(served*weights[j]/100);remaining-=guests;return {hour,guests,revenue:guests*30}});
return {...r,demand,capacity,served,revenue,food,labour,overhead,result:revenue-food-labour-overhead+r.deltaCash,hourly,serviceBlocked:service.safety<70};
});
const competencies=reports.daily.map(r=>({day:r.day,area:r.area,feedback:r.feedback,review:r.safety<70?'Riesame prioritario':'Riesame ordinario'}));
return {rows,competencies,totals:rows.reduce((a,r)=>({revenue:a.revenue+r.revenue,result:a.result+r.result,served:a.served+r.served}),{revenue:0,result:0,served:0})};
}
const api={model};if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.RestaurantTwin=api;
})(typeof globalThis!=='undefined'?globalThis:this);