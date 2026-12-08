import {baselineSignalSummary} from './baseline.js';

export function parseHistoricalBaseline(csv){
  const byArea={};
  for(const line of csv.trim().split(/\r?\n/).slice(1)){
    const [date,area,...values]=line.replaceAll('"','').split(',');
    const [starts,...rest]=values.map(Number);
    if(!byArea[area])byArea[area]=[];
    byArea[area].push({date,starts,steps:rest.slice(0,4),signals:rest.slice(4,6)});
  }
  return Object.fromEntries(Object.entries(byArea).map(([area,days])=>{
    const counts=[0,0,0,0];
    const signals=baselineSignalSummary(area,[0,0,0,0]).map(signal=>({...signal,users:0,continued:0}));
    for(const day of days){
      day.steps.forEach((value,index)=>{counts[index]+=value;});
      baselineSignalSummary(area,day.steps).forEach((signal,index)=>{
        signals[index].users+=day.signals[index];
        signals[index].continued+=signal.continued;
      });
    }
    const weeks=Array.from({length:Math.ceil(days.length/7)},(_,index)=>{
      const week=days.slice(index*7,index*7+7);
      return {date:week[0].date,steps:[0,1,2,3].map(step=>week.reduce((sum,day)=>sum+day.steps[step],0))};
    });
    return [area,{daily:days,days:days.length,from:days[0].date,to:days.at(-1).date,counts,signals,weeks}];
  }));
}
