// Seven-day synthetic monitoring data for workshop discussion, never live Statsig data.
const days=['1일','2일','3일','4일','5일','6일','7일'];
const normalExposures=[78,84,81,86,79,88,83];
const normalJumping=[0.2,0.3,0.3,0.4,0.4,0.5,0.4];
const stable=(start,end)=>Array.from({length:7},(_,index)=>+(start+(end-start)*index/6).toFixed(1));
const sum=values=>values.reduce((total,value)=>total+value,0);
const cumulative=values=>values.map((_,index)=>sum(values.slice(0,index+1)));

const cases={
  A:{control:stable(61,64),treatment:[62,64,66,67,68,69,69],jumping:[0.2,0.8,1.9,3.1,4.8,6.5,7.8]},
  B:{control:stable(51,52),treatment:stable(53,57),share:[61,61,61,61,61,61,61]},
  C:{control:stable(38,39),treatment:stable(39,41),exposures:[28,31,35,29,39,36,40]},
  D:{control:stable(36,37),treatment:[38,40,42,44,45,46,46],extra:{title:'예약 완료율 추이',unit:'%',max:40,control:[29,29,28,29,29,29,29],treatment:[28,27,25,24,22,21,20]}},
  E:{control:[58,59,60,60,60,60,60],treatment:[67,67,66,64,62,61,61]},
  F:{control:stable(42,43),treatment:stable(44,44.5),extra:{title:'기기별 티켓 상세 진입률',unit:'%',max:60,rows:[{label:'데스크톱 · Control',value:44,tone:'control'},{label:'데스크톱 · Treatment',value:53,tone:'treatment'},{label:'모바일 · Control',value:42,tone:'control'},{label:'모바일 · Treatment',value:36,tone:'warning'}]}},
  G:{control:stable(31,32),treatment:stable(34,42),extra:{title:'예약 단계 쿠폰 적용률 추이',unit:'%',max:30,control:stable(20,20),treatment:[20,20,20,19,19,19,19]}},
  H:{control:stable(46,47),treatment:stable(48,54),extra:{title:'예약 정보 입력 오류율 추이',unit:'%',max:7,control:stable(4.3,4.2),treatment:stable(4.2,4)}},
};

export function monitoringCharts(areaId,metricName){
  const scenario=cases[areaId];
  if(!scenario)return [];
  const exposures=scenario.exposures||normalExposures;
  const allocation=scenario.share||[50,49,51,50,49,50,50];
  const controlDaily=exposures.map((count,index)=>Math.round(count*allocation[index]/100));
  const treatmentDaily=exposures.map((count,index)=>count-controlDaily[index]);
  const controlTotal=sum(controlDaily),treatmentTotal=sum(treatmentDaily),total=controlTotal+treatmentTotal;
  const controlShare=+(controlTotal/total*100).toFixed(1);
  const charts=[
    {title:'누적 배정 사용자',unit:'명',max:600,kind:'lines',labels:days,series:[{label:'Control',values:cumulative(controlDaily),tone:'control'},{label:'Treatment',values:cumulative(treatmentDaily),tone:'treatment'}]},
    {title:'7일 그룹 배정 비율 · 계획 50:50',unit:'%',max:70,rows:[{label:'Control',value:controlShare,tone:'control'},{label:'Treatment',value:+(100-controlShare).toFixed(1),tone:'treatment'}]},
    {title:'일별 실험안 노출 사용자',unit:'명',max:100,kind:'lines',labels:days,series:[{label:'계획',values:[80,80,80,80,80,80,80],tone:'neutral'},{label:'관측',values:exposures,tone:'treatment'}]},
    {title:'양쪽 실험안 노출 사용자 비율',unit:'%',max:10,kind:'trend',labels:days,values:scenario.jumping||normalJumping},
    {title:`${metricName} 추이`,unit:'%',max:75,kind:'lines',labels:days,series:[{label:'Control',values:scenario.control,tone:'control'},{label:'Treatment',values:scenario.treatment,tone:'treatment'}]},
  ];
  if(scenario.extra){
    const extra=scenario.extra;
    charts.push(extra.rows?extra:{title:extra.title,unit:extra.unit,max:extra.max,kind:'lines',labels:days,series:[{label:'Control',values:extra.control,tone:'control'},{label:'Treatment',values:extra.treatment,tone:'treatment'}]});
  }
  return charts;
}
