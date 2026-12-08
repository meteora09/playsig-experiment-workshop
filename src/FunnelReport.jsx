import React, {useState} from 'react';
import {funnelCounts,journeyScenarios,stepDropoff} from './journeys';

const pct=value=>value===null?'—':`${Math.max(0,value*100).toFixed(1)}%`;

export default function FunnelReport({area,events}){
  const [source,setSource]=useState('sample');
  const scenario=journeyScenarios[area.id];
  const counts=source==='sample'?scenario.sample:funnelCounts(events,area.id);
  const base=Math.max(counts.control[0]||0,counts.treatment[0]||0,1);
  return <div className="workshop-card funnel-report"><div className="workshop-card-heading"><span>FUNNEL</span><div><h3>단계별 진입과 이탈</h3><p>한 사용자는 각 단계에 한 번만 집계합니다. 단계 사이의 이탈을 Control과 Treatment로 비교하세요.</p></div></div>
    <div className="funnel-controls"><div className="funnel-source" role="group" aria-label="퍼널 데이터 출처"><button className={source==='sample'?'selected':''} onClick={()=>setSource('sample')}>시뮬레이션 예시</button><button className={source==='local'?'selected':''} onClick={()=>setSource('local')}>이 브라우저 실습</button></div><span>{source==='sample'?'미리 준비한 예시 수치 · Statsig 실제 결과 아님':'이 브라우저에서 진행한 사용자 ID별 여정'}</span></div>
    <div className="funnel-table"><div className="funnel-table-head"><span>화면 단계</span><span>Control 진입 / 직전 단계 이탈</span><span>Treatment 진입 / 직전 단계 이탈</span></div>{scenario.steps.map((step,i)=><div className="funnel-row" key={step.id}><div className="funnel-step"><small>0{i+1}</small><strong>{step.title}</strong>{i===scenario.focus&&<em>변경 화면</em>}{i===scenario.success&&<em className="metric">1차 지표</em>}</div>{['control','treatment'].map(arm=><div className={`funnel-arm ${arm}`} key={arm}><div className="funnel-bar-track"><div style={{width:`${counts[arm][i]/base*100}%`}}/></div><strong>{counts[arm][i]}명</strong><small>이탈 {pct(stepDropoff(counts[arm],i))}</small></div>)}</div>)}</div>
    {source==='local'&&counts.control[0]+counts.treatment[0]===0&&<p className="funnel-empty">담당 화면에서 여정을 시작하면 이 브라우저의 단계별 진입이 표시됩니다. 다른 User ID로 반복해 여러 사용자의 흐름을 비교할 수 있습니다.</p>}
    <p className="funnel-note">1차 지표: <b>{area.primary}</b> · 해당 단계 진입 사용자 / 첫 단계 진입 사용자. 동일 ID는 단계마다 한 번만 집계하며, QA용 강제 미리보기는 퍼널 집계에서 제외합니다.</p>
  </div>;
}
