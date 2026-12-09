import test from 'node:test';
import assert from 'node:assert/strict';
import {activeStorefrontArea,storefrontStep} from '../src/storefrontExperiment.js';
import {journeyScenarios} from '../src/journeys.js';

test('each actual storefront focus screen maps to its existing Statsig experiment',()=>{
  const cases=[
    [{page:'home'},'A'],
    [{page:'travel',category:'hotel',hotelStage:'region'},'B'],
    [{page:'travel',category:'hotel',hotelStage:'results'},'C'],
    [{page:'detail',selected:{category:'hotel'},hotelRoomsOpen:true},'D'],
    [{page:'ticket',ticketGenre:'all'},'E'],
    [{page:'ticket',ticketGenre:'musical'},'F'],
    [{page:'benefits',couponDetailId:'welcome-10'},'G'],
    [{page:'checkout',checkoutStep:2},'H'],
  ];
  for(const [screen,area] of cases){
    assert.equal(activeStorefrontArea(screen),area);
    const focus=journeyScenarios[area].focus;
    assert.match(storefrontStep(area,focus).eventName,new RegExp(`^playsig_${area.toLowerCase()}_step_`));
  }
  assert.equal(activeStorefrontArea({page:'benefits'}),null);
  assert.equal(activeStorefrontArea({page:'checkout',checkoutStep:1}),null);
});
