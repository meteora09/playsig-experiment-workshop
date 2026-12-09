import React,{useState} from 'react';
import {ArrowRight,Check,ClipboardList,ExternalLink,FlaskConical,Play} from 'lucide-react';
import {getArm,workshopAreas} from './workshop';
import {journeyScenarios,stepDropoff} from './journeys';
import historicalCsv from '../data/historical-baseline/daily-summary.csv?raw';
import {parseHistoricalBaseline} from './historicalBaseline';
import {FunnelClueChart,SignalComparisonChart} from './ClueCharts';
import ReviewCaseChart from './ReviewCaseChart';
import ResultFact from './ResultFact';
import {workshopCases} from './workshopCases';
import {monitoringCharts} from './monitorCharts';
import {statsigMetricUrl,statsigPowerUrl,workshopGuidance,workshopMetricCandidates} from './workshopGuidance';
import './workshop.css';

const stages=[['hypothesis','상황·단서'],['design','지표 안내'],['implement','화면 QA'],['monitor','진행 점검'],['analyze','결과 분석']];
const Link=({href,children})=><a className="workshop-external" href={href} target="_blank" rel="noreferrer">{children}<ExternalLink size={14}/></a>;
const historicalBaseline=parseHistoricalBaseline(historicalCsv);
const formatCount=value=>value.toLocaleString('ko-KR');
const resultOptions=['배포','점진 배포','롤백','중단','기간 연장','재실험','추가 분석'];

function MetricDesignPanel({area,guide,candidates,roles,onRole,next}){
  const primary=candidates.find(candidate=>roles[candidate.name]==='primary');
  const secondary=candidates.filter(candidate=>roles[candidate.name]==='secondary').length;
  const guardrails=candidates.filter(candidate=>roles[candidate.name]==='guardrail').length;
  return <div className="workshop-card"><div className="workshop-card-heading"><span>02</span><div><h3>어떤 지표를 볼까요?</h3><p>팀 {area.id}의 실험에 사용할 지표를 고르고 역할을 정하세요. 현재 Statsig 실험 Scorecard에는 역할을 미리 지정하지 않았습니다.</p></div></div>
    <div className="workshop-metric-primer"><strong>역할을 정하는 기준</strong><p><b>주 지표</b>는 가설의 성공을 직접 판단할 행동, <b>보조 지표</b>는 이어지는 행동이나 추가 관찰, <b>가드레일</b>은 개선 과정에서 악화되면 안 되는 행동입니다.</p><p>첫 번째 후보는 실험 노출자 중 핵심 단계에 도달한 비율입니다. 나머지는 단계별 행동을 살펴보는 지표입니다. 어느 것을 주 지표로 삼을지는 팀에서 판단하세요.</p><p>Statsig 실험 설정에는 Primary와 Secondary가 있습니다. 가드레일로 고른 지표는 Secondary에 넣고, 허용할 악화 기준을 실험 메모에 적으세요. 실험을 시작하기 전에도 설정할 수 있습니다.</p></div>
    <div className="workshop-metric-list">{candidates.map((candidate,index)=><div className="workshop-metric-item" key={candidate.name}><span className="workshop-metric-number">{index+1}</span><div className="workshop-metric-copy"><strong>{candidate.title}</strong><code>{candidate.name}</code><p>{candidate.description}</p><small>수집: {candidate.eventName} · team_id={candidate.teamId} · step_id={candidate.stepId} · userID 단위</small><Link href={statsigMetricUrl(candidate.name)}>지표 정의 보기</Link></div><label>이 지표의 역할<select aria-label={`${candidate.title} 지표 역할`} value={roles[candidate.name]||''} onChange={event=>onRole(candidate.name,event.target.value)}><option value="">선택 전</option><option value="primary">주 지표</option><option value="secondary">보조 지표</option><option value="guardrail">가드레일</option><option value="exclude">사용 안 함</option></select></label></div>)}</div>
    <div className="workshop-metric-selection"><strong>팀의 선택</strong><span>주 지표: {primary?.title||'아직 선택하지 않음'} · 보조 {secondary}개 · 가드레일 {guardrails}개</span><small>이 선택은 브라우저에만 저장됩니다. Statsig의 {guide.experimentName}에 팀이 직접 반영한 뒤 실험을 시작하세요.</small></div>
    <div className="workshop-power-note"><strong>지표와 실제 이벤트의 관계</strong><p>화면에서 실험안을 읽으면 Statsig가 노출을 기록합니다. 단계 진입 시 SDK가 보내는 <code>funnel_step_view</code>를 <code>team_id</code>와 <code>step_id</code>로 구분합니다. 첫 번째 후보는 실험 노출 이후 핵심 단계에 한 번이라도 도달했는지를 사용자별로 계산하므로, Scorecard에서 노출자 대비 전환율로 비교할 수 있습니다. 진행 점검·결과 화면의 퍼센트 차트는 워크샵용 합성 예시입니다.</p><p>기간 계산기는 선택한 지표의 실제 과거값과 유입 규모로 기간을 추정합니다. 참고 지표 <code>{guide.powerMetric}</code>는 과거 기준선용으로 별도 수집됐고, 목업의 합성 차트 수치는 계산기에 자동 반영되지 않습니다. 과거 지표 처리가 끝나기 전에는 계산 결과가 표시되지 않을 수 있습니다.</p>{area.id==='H'&&<p>예약 정보 입력 오류율은 현재 별도 이벤트와 지표가 없습니다. 이를 가드레일로 쓰려면 태깅과 지표 정의가 추가로 필요합니다.</p>}</div>
    <div className="workshop-actions"><Link href={guide.experimentUrl}>Statsig 실험 설정</Link><Link href={statsigPowerUrl}>기간 계산기</Link><button className="workshop-next" onClick={next}>화면 QA 보기 <ArrowRight size={16}/></button></div>
  </div>;
}

function BaselineTrend({baseline}){
  const points=baseline.daily;
  const min=0;
  const max=Math.ceil(Math.max(...points.map(point=>point.starts))/10)*10;
  const height=104;
  const width=560;
  const coords=points.map((point,index)=>({x:20+index*(width-40)/(points.length-1),y:height-16-(point.starts-min)/(max-min||1)*(height-32)}));
  return <div className="workshop-baseline-trend"><div><strong>일별 여정 시작자</strong><small>56일 · 요일별 방문 규모의 변화</small></div><svg viewBox={`0 0 ${width} ${height}`} role="img" aria-label={`${points.map(point=>`${point.date.slice(5)} ${point.starts}명`).join(', ')}`}><line x1="20" y1={height-16} x2={width-20} y2={height-16} stroke="#dbe2f5"/><polyline points={coords.map(point=>`${point.x},${point.y}`).join(' ')} fill="none" stroke="#4059c8" strokeWidth="2.5" strokeLinejoin="round"/></svg><div className="workshop-baseline-trend-labels">{baseline.weeks.map((week,index)=><span key={week.date}><small>{index+1}주</small><strong>{week.date.slice(5)}</strong></span>)}</div></div>;
}

export default function WorkshopLab({workshop,onPatch,onLaunch,statsigStatus,effectiveArm,activeUserId,signedIn}){
  const [copied,setCopied]=useState(false);
  const area=workshopAreas.find(item=>item.id===workshop.selected)||workshopAreas[0];
  const journey=journeyScenarios[area.id];
  const guide=workshopGuidance(area.id);
  const metricCandidates=workshopMetricCandidates(area.id);
  const metricRoles=workshop.metricRoles?.[area.id]||{};
  const setMetricRole=(metricName,role)=>{
    const next={...metricRoles};
    if(role==='primary')for(const name of Object.keys(next))if(next[name]==='primary')delete next[name];
    if(role)next[metricName]=role;else delete next[metricName];
    onPatch({metricRoles:{...workshop.metricRoles,[area.id]:next}});
  };
  const reviewCase=workshopCases[area.id];
  const monitorCharts=monitoringCharts(area.id,area.primary);
  const resultAnswer=workshop.results?.[area.id]||{};
  const saveResult=patch=>onPatch({results:{...workshop.results,[area.id]:{...resultAnswer,...patch}}});
  const baseline=historicalBaseline[area.id];
  const counts=baseline.counts;
  const signals=baseline.signals;
  const arm=workshop.preview==='auto'?effectiveArm:getArm(workshop);
  const setStep=step=>onPatch({step});
  const copyLink=async()=>{await navigator.clipboard.writeText(`${window.location.origin}${window.location.pathname}#/team/${area.id}`);setCopied(true);setTimeout(()=>setCopied(false),1800);};

  return <section className="workshop-page shell">
    <div className="workshop-intro"><span className="workshop-kicker"><FlaskConical size={16}/> PLAYSIG EXPERIMENT WORKSHOP</span><h1>여덟 팀, 여덟 개의 실험 영역</h1><p>실험 전 행동 단서로 가설을 세우고 PLAYSIG 화면을 살펴보세요. 실험 중 점검과 종료 후 결과 분석은 팀별 합성 차트로 연습합니다.</p><div className="workshop-meta"><span>8개 영역</span><span>실험 전 기준선</span><span>팀별 점검·결과 사례</span><span>Statsig {statsigStatus}</span></div></div>
    <div className="workshop-layout"><aside className="workshop-areas" aria-label="팀별 실험 영역"><div className="workshop-side-title">실험 영역 선택 <small>각 팀이 한 영역을 담당</small></div>{workshopAreas.map(item=><button key={item.id} className={item.id===area.id?'selected':''} onClick={()=>onPatch({selected:item.id,userId:'',step:'hypothesis'})}><span className="workshop-team">{item.id}</span><span><strong>{item.name}</strong><small>{item.team}</small></span><ArrowRight size={15}/></button>)}</aside>
      <div className="workshop-main"><div className="workshop-area-head"><div><span className="workshop-eyebrow">TEAM {area.id} / {area.team}</span><h2>{area.name}</h2><p>{area.problem}</p></div><div className="workshop-actions"><button className="workshop-secondary" onClick={copyLink}>{copied?<Check size={16}/>:<ClipboardList size={16}/>} {copied?'링크 복사됨':'팀 링크 복사'}</button><button className="workshop-open" onClick={()=>onLaunch(area)}><Play size={16}/> PLAYSIG 화면 열기</button></div></div>
        <div className="workshop-flow-map"><strong>이 팀의 사용자 여정</strong><div>{journey.steps.map((screen,index)=><React.Fragment key={screen.id}><span>{index+1}. {screen.title}{index===journey.focus&&<em>담당 화면</em>}</span>{index<journey.steps.length-1&&<ArrowRight size={13}/>}</React.Fragment>)}</div></div>
        <div className="workshop-stages">{stages.map(([id,label],index)=><button key={id} className={workshop.step===id?'current':''} onClick={()=>setStep(id)}><span>{index+1}</span>{label}</button>)}</div>

        {workshop.step==='hypothesis'&&<div className="workshop-card"><div className="workshop-card-heading"><span>01</span><div><h3>실험 전 상황과 단서</h3><p>기준선의 이탈 구간과 행동을 보고 담당 화면을 살펴보세요.</p></div></div><div className="workshop-baseline"><div><strong>실험 전 방문자 {formatCount(counts[0])}명</strong><small>{baseline.from}~{baseline.to} · {baseline.days}일 합성 행동 데이터 · 실험 노출 없음</small></div><BaselineTrend baseline={baseline}/><FunnelClueChart steps={journey.steps} counts={counts} focus={journey.focus}/><SignalComparisonChart signals={signals} focusCount={counts[journey.focus]} nextCount={counts[journey.focus+1]}/></div><div className="workshop-clue"><strong>{guide.focusStep.title} → {guide.nextStep.title}</strong><span>이 구간 이탈 {(stepDropoff(counts,journey.focus+1)*100).toFixed(1)}% · {formatCount(counts[journey.focus])}명 중 {formatCount(counts[journey.focus+1])}명 진입</span></div><div className="workshop-hypothesis-example"><small>이 기준선에서 의도한 가설 예시</small><strong>{area.hypothesis}</strong><p>{signals.map(signal=>signal.label).join(' · ')} 행동과 {guide.nextStep.title} 진입의 차이를 확인하세요. 화면에서는 ‘{area.change}’ 안을 검증할 수 있습니다.</p></div><div className="workshop-hints"><strong>가설을 위한 질문</strong><ol><li>어떤 정보나 선택을 찾으려고 화면을 다시 살펴봤을까요?</li><li>위 행동을 한 사용자와 하지 않은 사용자의 다음 단계 진입은 어떻게 다를까요?</li><li>담당 화면의 요소 한 가지만 바꾼다면 무엇을 검증하겠나요?</li></ol><p>행동 단서만으로 원인을 단정할 수는 없습니다. 화면을 확인한 뒤 가설을 Statsig의 Hypothesis에 작성하세요.</p></div><div className="workshop-actions"><Link href={guide.experimentUrl}>Statsig에서 가설 작성</Link><button className="workshop-next" onClick={()=>setStep('design')}>지표 안내 보기 <ArrowRight size={16}/></button></div></div>}

        {workshop.step==='design'&&<MetricDesignPanel area={area} guide={guide} candidates={metricCandidates} roles={metricRoles} onRole={setMetricRole} next={()=>setStep('implement')}/>}

        {workshop.step==='implement'&&<div className="workshop-card"><div className="workshop-card-heading"><span>03</span><div><h3>Control / Treatment 화면 QA</h3><p>PLAYSIG의 실제 이용 화면에서 Control과 Treatment를 비교하세요.</p></div></div><div className="workshop-preview-grid"><div className="workshop-preview-option"><span>CONTROL</span><strong>기존 PLAYSIG 목업 화면</strong><p>현재 기본 UI를 유지합니다.</p></div><div className="workshop-preview-option treatment"><span>TREATMENT</span><strong>{area.message}</strong><p>{area.change}</p></div></div><div className="workshop-fields"><label>실제 화면 User ID (선택)<input value={workshop.userId} onChange={event=>onPatch({userId:event.target.value})} placeholder="비워두면 기기별 guest ID"/></label><label>화면 미리보기<select value={workshop.preview} onChange={event=>onPatch({preview:event.target.value})}><option value="auto">자동 배정</option><option value="control">Control 강제 미리보기</option><option value="treatment">Treatment 강제 미리보기</option></select></label></div><p className="workshop-identity-note">{signedIn?'로그인 중에는 계정 User ID가 실험 배정과 이벤트에 사용됩니다.':'비로그인 상태에서 비워두면 기기별 guest ID가 사용됩니다.'} 실제 배정은 담당 화면에서 확인합니다.</p><div className="workshop-assignment">현재 표시: <b>{arm==='treatment'?'Treatment':arm==='control'?'Control':'배정 대기'}</b><small>팀 {area.id} · {activeUserId}</small></div><div className="workshop-actions"><button className="workshop-open" onClick={()=>onLaunch(area)}><Play size={16}/> PLAYSIG 화면 열기</button><Link href={guide.experimentUrl}>Statsig 설정 확인</Link><button className="workshop-secondary" onClick={()=>setStep('monitor')}>진행 점검 보기 <ArrowRight size={16}/></button></div></div>}

        {workshop.step==='monitor'&&<div className="workshop-card"><div className="workshop-card-heading"><span>04</span><div><h3>실험 종료 전 진행상황 점검</h3><p>팀 {area.id}의 7일차 합성 모니터링 자료입니다. 배정, 노출, 사용자 ID, 성과 지표를 차례로 살펴보세요.</p></div></div><div className="workshop-case-intro"><small>중간 점검 · 팀 {area.id}</small><h4>어떤 신호를 먼저 확인해야 할까요?</h4><p>차트 사이의 차이와 추이를 비교한 뒤, 필요한 경우 아래 힌트를 열어보세요.</p></div><div className="workshop-monitor-grid">{monitorCharts.map(chart=><ReviewCaseChart key={chart.title} chart={chart}/>)}</div><details className="workshop-case-hint"><summary>점검 힌트 보기</summary><strong>{reviewCase.monitor.title}</strong><p>{reviewCase.monitor.summary}</p><p>{reviewCase.monitor.reading}</p></details><div className="workshop-actions"><button className="workshop-next" onClick={()=>setStep('analyze')}>종료 후 결과 보기 <ArrowRight size={16}/></button></div></div>}

        {workshop.step==='analyze'&&<div className="workshop-card"><div className="workshop-card-heading"><span>05</span><div><h3>종료 후 결과 분석</h3><p>팀 {area.id}의 합성 결과입니다. 차트와 수치를 보고 팀의 결정을 선택하세요. 실제 Statsig 결과는 아닙니다.</p></div></div><div className="workshop-case-intro"><small>결과 검토 · 팀 {area.id}</small><h4>{area.primary} 및 관련 지표를 함께 비교하세요</h4><p>개선 폭, 통계적 근거, 실험 중 점검 신호를 모두 고려하세요. 아래 수치에 마우스를 올리거나 선택하면 용어 설명을 볼 수 있습니다.</p></div><ReviewCaseChart chart={reviewCase.result.chart}/><div className="workshop-case-facts">{reviewCase.result.facts.map(fact=><ResultFact key={fact} fact={fact}/>)}</div><div className="workshop-decision"><label htmlFor={`result-choice-${area.id}`}>이 실험의 다음 결정</label><select id={`result-choice-${area.id}`} value={resultAnswer.decision||''} onChange={event=>saveResult({decision:event.target.value})}><option value="">결정을 선택하세요</option>{resultOptions.map(option=><option key={option} value={option}>{option}</option>)}</select><label htmlFor={`result-reason-${area.id}`}>그렇게 판단한 근거 (선택)</label><textarea id={`result-reason-${area.id}`} rows="3" value={resultAnswer.reason||''} onChange={event=>saveResult({reason:event.target.value})} placeholder="어떤 차트와 지표를 근거로 판단했나요?"/>{resultAnswer.decision&&<small>팀 {area.id}의 선택은 이 브라우저에 저장됐습니다.</small>}</div>{resultAnswer.decision&&<details className="workshop-case-hint"><summary>선택 후 사례 해설 보기</summary><strong>{reviewCase.result.title}</strong><p>{reviewCase.result.reading}</p><small>예시 판단 · {reviewCase.result.decision}</small><small>다음 확인 · {reviewCase.result.next}</small></details>}<div className="workshop-actions"><button className="workshop-secondary" onClick={()=>setStep('monitor')}>진행 점검 다시 보기</button><Link href={guide.experimentUrl}>실제 Statsig 실험 열기</Link></div></div>}

        <div className="workshop-event-log"><div><strong>이 브라우저의 화면 QA 기록</strong><small>최근 8개 · 팀별 로컬 기록</small></div>{(workshop.events||[]).filter(event=>event.area===area.id).slice(0,8).length?<ul>{workshop.events.filter(event=>event.area===area.id).slice(0,8).map((event,index)=><li key={`${event.at}-${index}`}><span>{event.name}</span><small>{event.arm} · {new Date(event.at).toLocaleTimeString('ko-KR')}</small></li>)}</ul>:<p>담당 화면을 열고 행동하면 여기에 표시됩니다.</p>}</div>
      </div>
    </div>
  </section>;
}
