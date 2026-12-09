import {journeyScenarios} from './journeys.js';

const project='https://console.statsig.com/cWrjBgHbCkGRpb0ZumJ6i';
export const statsigPowerUrl=`${project}/power_calculator`;
export const statsigMetricUrl=name=>`${project}/metrics/metrics_catalog/${name}/event_user`;
export const statsigExperimentUrl=area=>`${project}/experiments/playsig_workshop_team_${area.toLowerCase()}/setup`;

export function workshopMetricCandidates(area){
  const scenario=journeyScenarios[area];
  if(!scenario)return [];
  const success=scenario.steps[scenario.success];
  const conversion={
    name:`playsig_${area.toLowerCase()}_conversion_${success.id}`,
    title:`${scenario.metric} · 실험 성과`,
    description:`실험에 노출된 사용자 중 ${success.title}에 한 번 이상 도달한 비율입니다. 실험 노출이 분모이고, 이 단계의 첫 도달이 분자입니다.`,
    eventName:'funnel_step_view',
    teamId:area,
    stepId:success.id,
    kind:'conversion',
  };
  return [conversion,...scenario.steps.map((step,index)=>({
    name:`playsig_${area.toLowerCase()}_step_${index+1}_${step.id}`,
    title:`${step.title} · 단계 진입`,
    description:`${step.title}에 도달한 사용자 행동을 살펴보는 보조 지표입니다. 실험 Scorecard에서는 일별 참여율로 표시되어 여정 전체 전환율과 다릅니다.`,
    eventName:'funnel_step_view',
    teamId:area,
    stepId:step.id,
    kind:'step',
  }))];
}

export function workshopGuidance(area){
  const scenario=journeyScenarios[area];
  if(!scenario)return null;
  const metric=(prefix,index)=>`${prefix}_${area.toLowerCase()}_step_${index+1}_${scenario.steps[index].id}`;
  return {
    experimentName:`playsig_workshop_team_${area.toLowerCase()}`,
    experimentUrl:statsigExperimentUrl(area),
    focusStep:scenario.steps[scenario.focus],
    nextStep:scenario.steps[scenario.focus+1],
    populationMetric:metric('playsig_baseline',scenario.focus),
    powerMetric:metric('playsig_baseline',scenario.success),
    populationFilter:`baseline_step_view · team_id=${area} · step_id=${scenario.steps[scenario.focus].id}`,
  };
}
