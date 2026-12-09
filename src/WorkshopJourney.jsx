import React, {useEffect,useState} from 'react';
import {ArrowLeft,ArrowRight,Check,ChevronRight,FlaskConical,MapPin} from 'lucide-react';
import {journeyScenarios} from './journeys';
import ExperimentTreatment from './ExperimentTreatment';
import './journey.css';

export default function WorkshopJourney({area,arm,userId,previewMode,onQaToggle,onEvent,onFocus,onBack,onFinish}){
  const scenario=journeyScenarios[area.id];
  const [index,setIndex]=useState(0);
  const [answers,setAnswers]=useState({});
  const [hint,setHint]=useState(false);
  const [resolved,setResolved]=useState(null);
  const step=scenario.steps[index];
  const focus=index===scenario.focus;
  const activeArm=previewMode==='auto'?(resolved?.arm||arm):arm;
  const treatment=activeArm==='treatment'&&focus;
  const selected=answers[step.id];
  useEffect(()=>{
    let active=true;
    const record=async()=>{
      const evaluation=index===scenario.focus?await onFocus():null;
      if(!active)return;
      if(evaluation)setResolved(evaluation);
      onEvent('funnel_step_view',{step_id:step.id,step_index:index,arm:evaluation?.arm||resolved?.arm||arm});
    };
    record();return()=>{active=false};
  },[area.id,index,userId]);
  const next=()=>{
    if(!selected){setHint(true);return;}
    setHint(false);
    onEvent('funnel_step_complete',{step_id:step.id,step_index:index,choice:selected,arm:activeArm});
    if(index===scenario.steps.length-1){onEvent('journey_complete',{step_id:step.id,arm:activeArm});onFinish();return;}
    setIndex(value=>value+1);
    window.scrollTo({top:0,behavior:'smooth'});
  };
  const exit=()=>{onEvent('journey_exit',{step_id:step.id,step_index:index,arm:activeArm});onBack();};
  return <section className="journey-page shell" aria-label={`${area.name} 실습 여정`}>
    <div className="journey-top"><button className="journey-back" onClick={exit}><ArrowLeft size={17}/> 실험 설계로</button><div className="journey-context"><FlaskConical size={15}/> TEAM {area.id} · {area.name} <span>{activeArm==='treatment'?'Treatment':activeArm==='control'?'Control':'배정 대기'} · {userId}</span>{previewMode!=='auto'&&<small className="journey-qa-badge">로컬 QA</small>}<button className="journey-qa-switch" type="button" aria-label="QA 실험안 전환" title="QA 실험안 전환: Control ↔ Treatment" onClick={onQaToggle}>···</button></div></div>
    <div className="journey-progress" aria-label="여정 단계">{scenario.steps.map((item,i)=><div key={item.id} className={`${i===index?'active':''} ${i<index?'done':''}`}><span>{i<index?<Check size={13}/>:i+1}</span><small>{item.title}</small></div>)}</div>
    <div className="journey-shell"><div className="journey-visual" style={{backgroundImage:`linear-gradient(180deg,#121a42aa,#121a42dd),url('${scenario.image}')`}}><div><span>PLAYSIG EXPERIENCE</span><h2>{area.name}</h2><p>{area.problem}</p></div><div className="journey-visual-bottom"><MapPin size={16}/> 실습용 가상 서비스 · 실제 예약 없음</div></div>
      <div className="journey-content"><div className="journey-stage-label">STEP {String(index+1).padStart(2,'0')} / {String(scenario.steps.length).padStart(2,'0')}</div><h1>{step.title}</h1><p className="journey-prompt">{step.prompt}</p>
        {focus&&!activeArm?<p className="journey-hint" role="status">Statsig에서 실험 배정을 확인하고 있습니다…</p>:null}
        {treatment&&<ExperimentTreatment area={area} scenario={scenario} selected={selected} onChoose={option=>{setAnswers(previous=>({...previous,[step.id]:option}));setHint(false)}}/>}
        {(!focus||activeArm)&&<div className={`journey-options ${treatment?'has-recommendation':''}`} role="group" aria-label={`${step.title} 선택`}>
          {step.options.map((option,i)=><button key={option} className={selected===option?'selected':''} onClick={()=>{setAnswers(previous=>({...previous,[step.id]:option}));setHint(false)}}><span className="journey-option-dot">{selected===option?<Check size={14}/>:i+1}</span><span><strong>{option}</strong></span><ChevronRight size={17}/></button>)}
        </div>}
        {index>0&&<div className="journey-selected-summary"><strong>지금까지 선택</strong><p>{scenario.steps.slice(0,index).map(item=>answers[item.id]).filter(Boolean).join(' · ')}</p></div>}
        {hint&&<p className="journey-hint" role="alert">항목을 하나 선택한 뒤 진행해 주세요.</p>}
        <div className="journey-actions">{index>0&&<button className="journey-prev" onClick={()=>{setIndex(value=>value-1);setHint(false)}}>이전 단계</button>}<button className="journey-next" disabled={focus&&!activeArm} onClick={next}>{step.cta}<ArrowRight size={18}/></button></div>
      </div>
    </div>
    <p className="journey-disclaimer">이 화면과 선택지는 실험 워크샵용 예시입니다. Control과 Treatment는 동일한 단계·측정 기준을 사용합니다.</p>
  </section>;
}
