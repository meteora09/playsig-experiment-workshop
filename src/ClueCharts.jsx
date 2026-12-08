import React from 'react';

const number=value=>value.toLocaleString('ko-KR');
const percent=(part,total)=>total?`${(part/total*100).toFixed(1)}%`:'0.0%';

export function FunnelClueChart({steps,counts,focus}){
  return <section className="workshop-clue-chart" aria-label="단계별 진입 퍼널">
    <div className="workshop-clue-chart-head"><strong>어느 단계에서 멈췄을까요?</strong><small>56일간 단계별 고유 사용자</small></div>
    <div className="workshop-funnel-bars">{steps.map((step,index)=><div className={index===focus+1?'highlight':''} key={step.id}>
      <span className="workshop-funnel-bar-label">{index+1}. {step.title}</span>
      <span className="workshop-funnel-bar-track"><span style={{width:percent(counts[index],counts[0])}}/></span>
      <strong>{number(counts[index])}명</strong>
      <small>{index===0?'시작':`직전 단계 대비 ${percent(counts[index],counts[index-1])}`}</small>
    </div>)}</div>
  </section>;
}

export function SignalComparisonChart({signals,focusCount,nextCount}){
  return <section className="workshop-clue-chart" aria-label="행동별 다음 단계 진입률 비교">
    <div className="workshop-clue-chart-head"><strong>이 행동을 한 사용자는 다음 단계로 갔을까요?</strong><small>담당 화면 진입자 기준</small></div>
    <div className="workshop-signal-comparisons">{signals.map(signal=>{
      const otherUsers=focusCount-signal.users;
      const otherContinued=nextCount-signal.continued;
      const rows=[
        {label:'행동함',users:signal.users,continued:signal.continued,style:'signal'},
        {label:'행동 안 함',users:otherUsers,continued:otherContinued,style:'other'},
      ];
      return <div key={signal.id} className="workshop-signal-comparison"><strong>{signal.label}</strong>{rows.map(row=><div key={row.label} className={`workshop-signal-row ${row.style}`}>
        <span>{row.label}</span><span className="workshop-signal-bar-track"><span style={{width:percent(row.continued,row.users)}}/></span><b>{percent(row.continued,row.users)}</b><small>{number(row.continued)}/{number(row.users)}명</small>
      </div>)}</div>;
    })}</div>
    <p>두 집단의 차이는 관찰된 관계입니다. 원인은 화면과 사용자 맥락을 함께 살펴보고 실험으로 검증하세요.</p>
  </section>;
}
