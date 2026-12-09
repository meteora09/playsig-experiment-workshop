import React,{useId} from 'react';

function explanation(fact){
  const notes=[];
  if(fact.includes('p값'))notes.push('p값: 실제 차이가 없다고 가정할 때, 관측된 차이 이상이 우연히 나올 확률입니다. 흔히 0.05 미만을 유의성 판단 기준으로 쓰지만, 배정이나 추적에 문제가 있으면 p값만으로 결론 낼 수 없습니다.');
  if(fact.includes('MDE'))notes.push('MDE(최소 감지 가능 효과): 실험을 설계할 때 충분한 표본으로 구별하고자 정한 최소 변화 폭입니다. 관측된 개선 폭과 함께 비교하세요.');
  if(fact.includes('%p'))notes.push('%p(퍼센트포인트): 두 비율을 뺀 차이입니다. 40%에서 45%로 변하면 +5%p입니다.');
  if(fact.includes('표본'))notes.push('표본: 실험 결과를 계산하는 데 필요한 대상 사용자 수입니다. 계획보다 적으면 작은 차이를 구별하기 어려울 수 있습니다.');
  if(fact.includes('배정'))notes.push('배정 비율: 사용자를 Control과 Treatment에 나눈 실제 비율입니다. 계획한 비율과 크게 다르면 결과를 해석하기 전에 원인을 점검합니다.');
  if(fact.includes('양쪽 그룹 노출'))notes.push('양쪽 그룹 노출: 같은 사람이 Control과 Treatment를 모두 본 비율입니다. 사용자 ID 변경이나 배정 오류가 있는지 살펴볼 단서입니다.');
  if(fact.includes('보호 기준')||fact.includes('오류 증가'))notes.push('가드레일: 주 지표가 좋아져도 악화되면 안 되는 행동입니다. 사전에 정한 허용 범위를 함께 확인합니다.');
  return notes.join(' ');
}

export default function ResultFact({fact}){
  const id=useId();
  const help=explanation(fact);
  return <span className="workshop-fact-wrap">
    <button type="button" className="workshop-fact" aria-describedby={help?id:undefined} aria-label={help?`${fact}. 용어 설명 보기`:fact}>{fact}{help&&<span aria-hidden="true" className="workshop-fact-help">?</span>}</button>
    {help&&<span id={id} className="workshop-fact-tooltip" role="tooltip">{help}</span>}
  </span>;
}
