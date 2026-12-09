import test from 'node:test';
import assert from 'node:assert/strict';
import {assignedArm,resultSummary,workshopAreas} from '../src/workshop.js';
import {funnelCounts,journeyScenarios,stepDropoff} from '../src/journeys.js';
import {baselineStepCounts,baselineSignalIds,baselineSignalSummary} from '../src/baseline.js';
import {workshopGuidance,workshopMetricCandidates} from '../src/workshopGuidance.js';
import {stepMetricEvent} from '../src/experimentEvents.js';
import {workshopCases} from '../src/workshopCases.js';
import {monitoringCharts} from '../src/monitorCharts.js';

test('each team has a distinct, complete simulated monitoring and result case',()=>{
  assert.deepEqual(Object.keys(workshopCases).sort(),workshopAreas.map(area=>area.id).sort());
  for(const phase of ['monitor','result']){
    assert.equal(new Set(workshopAreas.map(area=>workshopCases[area.id][phase].code)).size,8);
    for(const area of workshopAreas){
      const study=workshopCases[area.id][phase];
      assert.ok(study.title&&study.reading&&study.chart.title);
      const values=study.chart.kind==='trend'?study.chart.values:study.chart.rows.map(row=>row.value);
      assert.ok(values.length>=2);
      assert.ok(values.every(value=>Number.isFinite(value)&&value>=0&&value<=study.chart.max));
    }
  }
});

test('monitoring charts cover assignment, exposure, identity, and team-specific signals',()=>{
  for(const area of workshopAreas){
    const charts=monitoringCharts(area.id,area.primary);
    assert.ok(charts.length>=5);
    assert.ok(charts.some(chart=>chart.title.includes('누적 배정')));
    assert.ok(charts.some(chart=>chart.title.includes('배정 비율')));
    assert.ok(charts.some(chart=>chart.title.includes('노출 사용자')));
    assert.ok(charts.some(chart=>chart.title.includes('양쪽 실험안')));
    assert.ok(charts.some(chart=>chart.title.includes(area.primary)));
    for(const chart of charts){
      const values=chart.kind==='lines'?chart.series.flatMap(series=>series.values):chart.kind==='trend'?chart.values:chart.rows.map(row=>row.value);
      assert.ok(values.every(value=>Number.isFinite(value)&&value>=0&&value<=chart.max));
    }
  }
  assert.equal(monitoringCharts('A','탐색 시작률')[3].values.at(-1),7.8);
  assert.ok(monitoringCharts('B','호텔 목록 진입률')[1].rows[0].value>=60);
  assert.equal(monitoringCharts('C','상품 상세 진입률')[2].series[1].values.reduce((a,b)=>a+b),238);
});

test('Statsig guidance maps each team to its actual target and baseline metric',()=>{
  for(const [area,scenario] of Object.entries(journeyScenarios)){
    const guide=workshopGuidance(area);
    const candidates=workshopMetricCandidates(area);
    assert.equal(candidates.length,scenario.steps.length+1);
    assert.equal(candidates[0].name,`playsig_${area.toLowerCase()}_conversion_${scenario.steps[scenario.success].id}`);
    assert.equal(candidates[0].kind,'conversion');
    assert.ok(candidates.every(candidate=>candidate.eventName==='funnel_step_view'&&candidate.teamId===area));
    assert.ok(candidates.slice(1).every((candidate,index)=>candidate.stepId===scenario.steps[index].id));
    assert.equal(stepMetricEvent(area,scenario.success,scenario.steps[scenario.success].id),candidates[scenario.success+1].name);
    assert.equal(guide.powerMetric,`playsig_baseline_${area.toLowerCase()}_step_${scenario.success+1}_${scenario.steps[scenario.success].id}`);
    assert.ok(guide.populationFilter.includes(`step_id=${scenario.steps[scenario.focus].id}`));
  }
});

test('baseline worksheet data matches each team funnel and keeps signals on the focus screen',()=>{
  for(const [area,scenario] of Object.entries(journeyScenarios)){
    const counts=baselineStepCounts(area);
    assert.deepEqual(counts,scenario.sample.control);
    const signals=baselineSignalSummary(area);
    assert.equal(signals.length,2);
    for(const signal of signals){
      assert.ok(signal.users>signal.continued);
      assert.ok(signal.continued>=0);
    }
    assert.deepEqual(baselineSignalIds(area,counts[scenario.focus]),[]);
  }
});

test('eight teams have isolated experiment areas and events',()=>{
  assert.equal(workshopAreas.length,8);
  assert.equal(new Set(workshopAreas.map(area=>area.id)).size,8);
  assert.equal(new Set(workshopAreas.map(area=>area.event)).size,8);
  for(const area of workshopAreas){
    const scenario=journeyScenarios[area.id];
    assert.equal(scenario.steps.length,4);
    assert.ok(scenario.details.length>=2);
    assert.ok(scenario.focus<scenario.success);
    assert.equal(new Set(scenario.steps.map(step=>step.id)).size,4);
    for(const arm of ['control','treatment'])assert.ok(scenario.sample[arm].every((value,index,all)=>index===0||value<=all[index-1]));
  }
});

test('auto assignment is stable for a team and user',()=>{
  assert.equal(assignedArm('A','team-A-001'),assignedArm('A','team-A-001'));
  assert.ok(['control','treatment'].includes(assignedArm('H','team-H-001')));
});

test('result calculations reject impossible counts and show point differences',()=>{
  assert.equal(resultSummary({controlVisitors:10,treatmentVisitors:10,controlConversions:11,treatmentConversions:3}),null);
  const result=resultSummary({controlVisitors:100,treatmentVisitors:100,controlConversions:20,treatmentConversions:27});
  assert.equal(result.control,0.2);
  assert.equal(result.treatment,0.27);
  assert.ok(Math.abs(result.difference-0.07)<1e-10);
});

test('local funnel counts unique auto assigned users and excludes QA previews',()=>{
  const events=[
    {area:'A',name:'funnel_step_view',step_id:'landing',arm:'control',userId:'user-1',previewMode:'auto'},
    {area:'A',name:'funnel_step_view',step_id:'landing',arm:'control',userId:'user-1',previewMode:'auto'},
    {area:'A',name:'funnel_step_view',step_id:'category',arm:'control',userId:'user-1',previewMode:'auto'},
    {area:'A',name:'funnel_step_view',step_id:'landing',arm:'treatment',userId:'qa-1',previewMode:'treatment'},
  ];
  const result=funnelCounts(events,'A');
  assert.deepEqual(result.control,[1,1,0,0]);
  assert.deepEqual(result.treatment,[0,0,0,0]);
  assert.ok(Math.abs(stepDropoff([10,7,4,2],1)-0.3)<1e-10);
});

test('screens before experiment exposure retain the eventual assigned arm',()=>{
  const events=[
    {area:'D',name:'funnel_step_view',step_id:'detail',arm:null,userId:'poc-new',previewMode:'auto'},
    {area:'D',name:'funnel_step_view',step_id:'rooms',arm:'treatment',userId:'poc-new',previewMode:'auto'},
  ];
  assert.deepEqual(funnelCounts(events,'D').treatment,[1,1,0,0]);
});
