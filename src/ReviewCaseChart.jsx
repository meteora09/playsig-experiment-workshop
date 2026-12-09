import React from 'react';

const display=(value,unit)=>`${Number.isInteger(value)?value:value.toFixed(1)}${unit}`;

export default function ReviewCaseChart({chart}){
  if(chart.kind==='lines'){
    const width=560,height=152,pad=30;
    const colors={control:'#8d98ac',treatment:'#4059c8',neutral:'#c29b59',warning:'#d89437'};
    const allValues=chart.series.flatMap(series=>series.values);
    const low=Math.min(...allValues),high=Math.max(...allValues);
    const zoom=chart.unit==='%'||chart.unit==='%p';
    const margin=Math.max(0.5,(high-low)*0.25);
    const axisMin=zoom?Math.max(0,Math.floor((low-margin)*10)/10):0;
    const axisMax=zoom?Math.min(chart.max,Math.ceil((high+margin)*10)/10):chart.max;
    const points=values=>values.map((value,index)=>`${pad+index*(width-pad*2)/(values.length-1)},${height-pad-(value-axisMin)/(axisMax-axisMin||1)*(height-pad*2)}`).join(' ');
    return <div className="workshop-case-chart" role="img" aria-label={`${chart.title}: ${chart.series.map(series=>`${series.label} ${series.values.map((value,index)=>`${chart.labels[index]} ${display(value,chart.unit)}`).join(', ')}`).join('; ')}`}>
      <strong>{chart.title}</strong><svg viewBox={`0 0 ${width} ${height}`} aria-hidden="true"><line x1={pad} y1={height-pad} x2={width-pad} y2={height-pad} stroke="#dbe1ed"/>{chart.series.map(series=><polyline key={series.label} points={points(series.values)} fill="none" stroke={colors[series.tone]||colors.neutral} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>)}</svg>
      <div className="workshop-case-legend">{chart.series.map(series=><span key={series.label}><i style={{background:colors[series.tone]||colors.neutral}}/>{series.label}<b>{display(series.values.at(-1),chart.unit)}</b></span>)}{zoom&&<small>세로축 {display(axisMin,chart.unit)}–{display(axisMax,chart.unit)}</small>}</div><div className="workshop-case-axis"><small>1일</small><small>4일</small><small>7일</small></div>
    </div>;
  }
  if(chart.kind==='trend'){
    const width=560,height=152,pad=30;
    const points=chart.values.map((value,index)=>({x:pad+index*(width-pad*2)/(chart.values.length-1),y:height-pad-value/chart.max*(height-pad*2)}));
    return <div className="workshop-case-chart" role="img" aria-label={`${chart.title}: ${chart.labels.map((label,index)=>`${label} ${display(chart.values[index],chart.unit)}`).join(', ')}`}>
      <strong>{chart.title}</strong><svg viewBox={`0 0 ${width} ${height}`} aria-hidden="true"><line x1={pad} y1={height-pad} x2={width-pad} y2={height-pad} stroke="#dbe1ed"/><polyline points={points.map(point=>`${point.x},${point.y}`).join(' ')} fill="none" stroke="#4059c8" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>{points.map((point,index)=><circle key={index} cx={point.x} cy={point.y} r="4" fill="#4059c8"/>)}</svg><div className="workshop-case-trend-labels">{chart.labels.map((label,index)=><span key={label}><small>{label}</small><b>{display(chart.values[index],chart.unit)}</b></span>)}</div>
    </div>;
  }
  return <div className="workshop-case-chart" role="img" aria-label={`${chart.title}: ${chart.rows.map(row=>`${row.label} ${display(row.value,chart.unit)}`).join(', ')}`}>
    <strong>{chart.title}</strong><div className="workshop-case-bars">{chart.rows.map(row=><div className="workshop-case-bar" key={row.label}><span>{row.label}</span><div className="workshop-case-track"><i className={`tone-${row.tone||'neutral'}`} style={{width:`${Math.min(100,row.value/chart.max*100)}%`}}/></div><b>{display(row.value,chart.unit)}</b></div>)}</div>
  </div>;
}
