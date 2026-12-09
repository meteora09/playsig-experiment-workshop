// Each team owns one Statsig experiment. No client key means local-only rehearsal.
import {stepMetricEvent} from './experimentEvents';
export const statsigWorkshopConfig={
  clientKey:import.meta.env.VITE_STATSIG_CLIENT_KEY||'',
  environment:import.meta.env.VITE_STATSIG_ENVIRONMENT||'production',
  prefix:import.meta.env.VITE_STATSIG_EXPERIMENT_PREFIX||'playsig_workshop_team_',
};

const GUEST_KEY='playsig-statsig-guest-id';
let client;
let clientUserId;
let pending=Promise.resolve();

export function storefrontUserId(user){
  if(user?.id)return user.id;
  let id=localStorage.getItem(GUEST_KEY);
  if(!id){id=`guest-${crypto.randomUUID()}`;localStorage.setItem(GUEST_KEY,id)}
  return id;
}

export const experimentKey=areaId=>`${statsigWorkshopConfig.prefix}${areaId.toLowerCase()}`;

async function withUser(userId,operation){
  if(!statsigWorkshopConfig.clientKey)return null;
  pending=pending.catch(()=>{}).then(async()=>{
    if(!client){
      const {StatsigClient}=await import('@statsig/js-client');
      client=new StatsigClient(statsigWorkshopConfig.clientKey,{userID:userId},{environment:{tier:statsigWorkshopConfig.environment}});
      await client.initializeAsync({timeoutMs:2500});
      clientUserId=userId;
    }else if(clientUserId!==userId){
      await client.updateUserAsync({userID:userId},{timeoutMs:2500});
      clientUserId=userId;
    }
    return operation(client);
  });
  return pending;
}

export async function evaluateTeam(areaId,userId){
  return withUser(userId,sdk=>{
    // Reading the experiment when the changed screen appears records exposure.
    const experiment=sdk.getExperiment(experimentKey(areaId));
    const experience=experiment.get('experience','control');
    const group=experiment.groupName||'';
    return {arm:group?(experience==='treatment'?'treatment':'control'):'control',group,reason:experiment.details?.reason||''};
  });
}

export async function logTeamEvent(areaId,userId,eventName,metadata={}){
  return withUser(userId,sdk=>{
    sdk.logEvent({eventName,value:areaId,metadata:{team_id:areaId,...metadata}});
    if(eventName==='funnel_step_view'&&Number.isInteger(metadata.step_index)&&metadata.step_id){
      sdk.logEvent({eventName:stepMetricEvent(areaId,metadata.step_index,metadata.step_id),metadata:{team_id:areaId,step_id:metadata.step_id}});
    }
    return true;
  });
}

export async function syncStatsigUser(userId){return withUser(userId,()=>true);}

export async function trackBehavior(tag,user){
  if(!tag)return false;
  try{
    return await withUser(storefrontUserId(user),sdk=>{
      sdk.logEvent({eventName:tag.eventType,metadata:tag.properties});
      return true;
    });
  }catch(error){
    console.warn('Statsig 이벤트 기록 실패',error);
    return false;
  }
}

export async function trackStorefrontEvent(eventName,metadata,user){
  return trackBehavior({eventType:eventName,properties:metadata},user);
}
