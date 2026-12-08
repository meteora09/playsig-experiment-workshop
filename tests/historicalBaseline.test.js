import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {parseHistoricalBaseline} from '../src/historicalBaseline.js';

test('56-day baseline provides eight complete team funnels and weekly summaries',()=>{
  const csv=readFileSync(new URL('../data/historical-baseline/daily-summary.csv',import.meta.url),'utf8');
  const baseline=parseHistoricalBaseline(csv);
  assert.equal(Object.keys(baseline).length,8);
  for(const area of Object.keys(baseline)){
    const entry=baseline[area];
    assert.equal(entry.days,56);
    assert.equal(entry.weeks.length,8);
    assert.equal(entry.counts[0],entry.weeks.reduce((sum,week)=>sum+week.steps[0],0));
    assert.ok(entry.counts.every((count,index)=>index===0||count<=entry.counts[index-1]));
    assert.ok(entry.signals.every(signal=>signal.continued<=signal.users));
  }
});
