import React from 'react';
import './storefront-experiment.css';

const content={
  A:{title:'어디서 시작할까요?',detail:'원하는 즐거움으로 바로 이동해 보세요.',actions:[['호텔·리조트','hotel'],['공연·티켓','ticket']]},
  B:{title:'많이 찾는 숙소 지역',detail:'지역을 먼저 고르면 일정과 숙소를 이어서 확인할 수 있어요.',actions:[['서울','서울'],['제주','제주'],['부산','부산']]},
  C:{title:'내게 맞는 숙소를 더 쉽게 비교',detail:'가격 또는 후기를 기준으로 목록을 살펴보세요.',actions:[['낮은 가격순','price'],['평점순','rating']]},
  D:{title:'예약 전 취소 조건 확인',detail:'객실별 무료 취소 마감일을 먼저 확인하세요.',actions:[['객실 조건 비교','rooms']]},
  E:{title:'보고 싶은 공연부터 빠르게',detail:'관심 있는 장르를 선택하면 공연 목록으로 이동해요.',actions:[['뮤지컬','musical'],['콘서트','concert'],['전시','exhibition']]},
  F:{title:'추천 기준을 확인하고 고르세요',detail:'인기 공연과 할인 상품을 한눈에 비교할 수 있어요.',actions:[['인기 랭킹','genre-ranking'],['할인 중','genre-discount']]},
  G:{title:'쿠폰은 이렇게 사용해요',detail:'① 쿠폰 받기  ② 적용 가능한 상품 선택  ③ 예약 화면에서 혜택 확인',actions:[]},
  H:{title:'예약 전 마지막 확인',detail:'상품, 이용 날짜, 인원과 취소 조건을 확인한 뒤 예약을 완료하세요.',actions:[]},
};

export default function StorefrontTreatment({area,onAction}){
  const item=content[area];if(!item)return null;
  return <section className={`storefront-treatment storefront-treatment-${area.toLowerCase()}`} aria-label={`${item.title} 안내`}>
    <span className="storefront-treatment-mark">PLAYSIG 추천</span><strong>{item.title}</strong><p>{item.detail}</p>
    {!!item.actions.length&&<div>{item.actions.map(([label,value])=><button type="button" key={value} onClick={()=>onAction?.(value)}>{label} ↗</button>)}</div>}
  </section>;
}
