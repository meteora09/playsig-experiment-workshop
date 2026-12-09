import React from 'react';
import {Check,ShieldCheck,Star} from 'lucide-react';

// One focused, ready-to-run change per team. Statsig's `experience` parameter selects it.
export default function ExperimentTreatment({area,scenario,selected,onChoose}){
  const options=scenario.steps[scenario.focus].options;
  const heading={A:'빠른 탐색',B:'많이 찾는 지역',C:'비교 기준',D:'취소 조건 먼저 보기',E:'장르 바로가기',F:'추천 기준',G:'쿠폰 사용 방법',H:'예약 전 최종 점검'}[area.id];
  const descriptions={
    A:'숙소와 티켓 중 원하는 경로를 바로 선택하세요.',
    B:'인기 지역을 선택하면 다음 화면에서 날짜를 정할 수 있어요.',
    C:'가격과 후기를 기준으로 숙소 목록을 정렬해 보세요.',
    D:'객실을 고르기 전에 취소 마감 시간을 확인하세요.',
    E:'관심 있는 장르를 누르면 해당 공연으로 바로 이동해요.',
    F:'어떤 기준으로 추천하는지 확인하고 공연을 고르세요.',
    G:'쿠폰 받기부터 예약 적용까지 세 단계로 확인하세요.',
    H:'예약 버튼을 누르기 전에 날짜·인원·취소 조건을 확인하세요.',
  };
  const choices=['A','B','C','E','F'].includes(area.id);
  return <div className={`journey-treatment journey-treatment-${area.id.toLowerCase()}`}>
    <div className="journey-treatment-icon">{['D','H'].includes(area.id)?<ShieldCheck size={22}/>:<Star size={22}/>}</div>
    <div className="journey-treatment-body"><small>{heading}</small><strong>{area.message}</strong><p>{descriptions[area.id]}</p>
      {choices?<div className="journey-treatment-choices">{options.map((option,index)=><button key={option} type="button" className={selected===option?'active':''} onClick={()=>onChoose(option)}>{selected===option?<Check size={14}/>:<span>{index+1}</span>}{option}</button>)}</div>:
        <ol className="journey-treatment-checklist">{scenario.details.map(detail=><li key={detail}>{detail}</li>)}</ol>}
    </div>
  </div>;
}
