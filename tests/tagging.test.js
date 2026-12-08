import test from 'node:test';
import assert from 'node:assert/strict';
import {searchTag,detailTag,favoriteTag,checkoutIntroTags,bookingCompleteTags} from '../src/tagging.js';

const product={id:'hotel-1',title:'테스트 호텔',category:'hotel',region:'서울',price:90000,quantity:2};

test('storefront behavior uses Statsig event names and plain metadata',()=>{
  assert.deepEqual(searchTag('  서울  ','hotel'),{
    eventType:'search_performed',properties:{keyword:'서울',category_name:'호텔/리조트'},
  });
  assert.equal(detailTag(product).eventType,'product_detail_viewed');
  assert.equal(detailTag(product).properties.property_id,product.id);
  assert.equal(favoriteTag(product,false).eventType,'favorite_added');
  assert.equal(favoriteTag(product,true).eventType,'favorite_removed');
});

test('checkout and completion keep product and booking IDs for Statsig metrics',()=>{
  const [checkout]=checkoutIntroTags([product],'2026-12-04',2);
  const [complete]=bookingCompleteTags([product],{id:'booking-1',date:'2026-12-04',guests:2});
  assert.equal(checkout.eventType,'checkout_started');
  assert.equal(checkout.properties.reserve_price,180000);
  assert.equal(complete.eventType,'booking_completed');
  assert.equal(complete.properties.composite_order_id,'booking-1');
  assert.equal(complete.properties.property_id,'hotel-1');
});
