import {journeyScenarios} from './journeys.js';

const project='https://console.statsig.com/cWrjBgHbCkGRpb0ZumJ6i';
export const statsigPowerUrl=`${project}/power_calculator`;
export const statsigMetricUrl=name=>`${project}/metrics/metrics_catalog/${name}/event_user`;
export const statsigExperimentUrl=area=>`${project}/experiments/playsig_workshop_team_${area.toLowerCase()}/setup`;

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
    primaryMetric:metric('playsig',scenario.success),
    guardrailMetric:scenario.success<scenario.steps.length-1?metric('playsig',scenario.steps.length-1):null,
    populationFilter:`baseline_step_view · team_id=${area} · step_id=${scenario.steps[scenario.focus].id}`,
  };
}
