import {journeyScenarios} from './journeys.js';

export const baselineSignals={
  A:[['search_field_focused','홈 검색창 선택'],['home_category_switched','홈 카테고리 전환']],
  B:[['region_list_scrolled','지역 목록 스크롤'],['region_selection_changed','선택 지역 변경']],
  C:[['sort_menu_opened','정렬 메뉴 열기'],['hotel_card_expanded','호텔 카드 정보 펼치기']],
  D:[['cancellation_policy_opened','취소 규정 열기'],['room_card_compared','다른 객실 카드 비교']],
  E:[['genre_tab_switched','장르 탭 전환'],['ticket_search_focused','공연 검색창 선택']],
  F:[['filter_panel_opened','필터 패널 열기'],['sort_option_changed','정렬 기준 변경']],
  G:[['coupon_terms_opened','쿠폰 조건 열기'],['eligible_products_opened','적용 상품 보기']],
  H:[['booking_summary_reopened','예약 정보 다시 보기'],['cancellation_policy_opened','취소 규정 열기']],
};

export function baselineStepCounts(area,starts=120){
  const source=journeyScenarios[area].sample.control;
  return source.map((count,index)=>index===0?starts:Math.round(count*starts/source[0]));
}

export function baselineSignalIds(area,ordinal,counts=baselineStepCounts(area)){
  const scenario=journeyScenarios[area];
  if(ordinal>=counts[scenario.focus])return [];
  const continues=ordinal<counts[scenario.focus+1];
  return baselineSignals[area].filter((_,index)=>ordinal%10<(index===0?(continues?2:7):(continues?1:4))).map(([id])=>id);
}

export function baselineSignalSummary(area,counts=baselineStepCounts(area)){
  return baselineSignals[area].map(([id,label])=>{
    const users=Array.from({length:counts[0]},(_,ordinal)=>ordinal).filter(ordinal=>baselineSignalIds(area,ordinal,counts).includes(id));
    return {id,label,users:users.length,continued:users.filter(ordinal=>ordinal<counts[journeyScenarios[area].focus+1]).length};
  });
}
