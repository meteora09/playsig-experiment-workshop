import React from 'react';

const display=(value,unit)=>`${Number.isInteger(value)?value:value.toFixed(1)}${unit}`;

export default function ReviewCaseChart({chart}){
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
