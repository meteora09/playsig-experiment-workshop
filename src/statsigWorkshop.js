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

function observeDelivery(sdk){
  sdk.on('log_event_called',({event})=>console.info('Statsig 이벤트 큐 등록',event.eventName));
  sdk.on('pre_logs_flushed',({events})=>console.info('Statsig 이벤트 전송 시도',events.map(event=>event.eventName).join(',')));
  sdk.on('logs_flushed',({events})=>console.info('Statsig 이벤트 전송 완료',events.map(event=>event.eventName).join(',')));
  sdk.on('initialization_failure',()=>console.warn('Statsig SDK 초기화 실패'));
  sdk.on('error',({error,tag})=>console.warn('Statsig SDK 오류',tag,error));
}

export function storefrontUserId(user){
  if(user?.id)return user.id;
  let id=localStorage.getItem(GUEST_KEY);
  if(!id){id=`guest-${crypto.randomUUID()}`;localStorage.setItem(GUEST_KEY,id)}
  return id;
}

export const experimentKey=areaId=>`${statsigWorkshopConfig.prefix}${areaId.toLowerCase()}`;
export const smokeExperimentKey='playsig_workshop_smoke_test';

async function withUser(userId,operation){
  if(!statsigWorkshopConfig.clientKey)return null;
  pending=pending.catch(()=>{}).then(async()=>{
    if(!client){
      const {StatsigClient}=await import('@statsig/js-client');
      client=new StatsigClient(statsigWorkshopConfig.clientKey,{userID:userId},{environment:{tier:statsigWorkshopConfig.environment}});
      observeDelivery(client);
      await client.initializeAsync({timeoutMs:2500});
      console.info('Statsig SDK 초기화 상태',client.loadingStatus);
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

export async function evaluateSmokeTest(userId){
  return withUser(userId,sdk=>{
    const experiment=sdk.getExperiment(smokeExperimentKey);
    const experience=experiment.get('experience','control');
    return {arm:experience==='treatment'?'treatment':'control',group:experiment.groupName||'',reason:experiment.details?.reason||''};
  });
}

export async function logSmokeClick(userId,arm){
  return withUser(userId,async sdk=>{
    sdk.logEvent({eventName:'playsig_smoke_cta_clicked',metadata:{experiment:smokeExperimentKey,variant:arm}});
    await sdk.flush();
    return true;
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
