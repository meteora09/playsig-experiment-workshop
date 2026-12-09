import {journeyScenarios} from './journeys.js';

const project='https://console.statsig.com/cWrjBgHbCkGRpb0ZumJ6i';
export const statsigPowerUrl=`${project}/power_calculator`;
export const statsigMetricUrl=name=>`${project}/metrics/metrics_catalog/${name}/event_user`;
export const statsigExperimentUrl=area=>`${project}/experiments/playsig_workshop_team_${area.toLowerCase()}/setup`;

export function workshopMetricCandidates(area){
  const scenario=journeyScenarios[area];
  if(!scenario)return [];
  return scenario.steps.map((step,index)=>({
    name:`playsig_${area.toLowerCase()}_step_${index+1}_${step.id}`,
    title:step.title,
    description:`${step.title} 단계에 도달한 고유 사용자 수입니다. 같은 User ID의 반복 방문은 한 명으로 셉니다.`,
    eventName:'funnel_step_view',
    teamId:area,
    stepId:step.id,
  }));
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
