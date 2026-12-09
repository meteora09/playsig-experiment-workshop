import {journeyScenarios} from './journeys.js';
import {stepMetricEvent} from './experimentEvents.js';

export function activeStorefrontArea({page,category,ticketGenre,selected,hotelStage,hotelRoomsOpen,couponDetailId,checkoutStep}){
  if(page==='home')return 'A';
  if(page==='travel'&&category==='hotel')return hotelStage==='results'?'C':'B';
  if(page==='list'&&category==='hotel')return 'C';
  if(page==='detail'&&selected?.category==='hotel'&&hotelRoomsOpen)return 'D';
  if(page==='ticket')return ticketGenre==='all'?'E':'F';
  if(page==='benefits'&&couponDetailId)return 'G';
  if(page==='checkout'&&checkoutStep===2)return 'H';
  return null;
}

export function storefrontStep(area,index){
  const step=journeyScenarios[area]?.steps[index];
  return step?{eventName:stepMetricEvent(area,index,step.id),stepId:step.id,index}:null;
}
