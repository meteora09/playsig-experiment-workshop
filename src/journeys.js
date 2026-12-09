// A funnel is a sequence of distinct screens. Counts are unique users per arm and step.
export const journeyScenarios={
  A:{focus:0,success:1,details:['호텔·리조트와 공연 티켓을 한 번에 탐색','상품 유형을 고르면 맞춤 목록으로 이동'],metric:'탐색 시작률',image:'media/photo-1566073771259-6a8506099945.jpg',sample:{control:[120,78,48,24],treatment:[120,93,59,31]},ideas:['숙소·티켓 빠른 시작 버튼','목적별 추천 카드','첫 화면 검색창 문구'],steps:[
    {id:'landing',title:'여행·공연 홈',prompt:'어떤 즐거움을 찾고 계신가요?',options:['숙소 둘러보기','티켓 둘러보기','이번 주 특가'],cta:'탐색 시작'},
    {id:'category',title:'탐색 경로',prompt:'관심 있는 상품 유형을 골라주세요.',options:['호텔/리조트','뮤지컬·공연','전시·체험'],cta:'상품 목록 보기'},
    {id:'results',title:'추천 상품 목록',prompt:'마음에 드는 상품을 확인해보세요.',options:['제주 오션뷰 스테이','서울 시티 호텔','뮤지컬 〈미드나잇〉'],cta:'상세 보기'},
    {id:'detail',title:'상품 상세',prompt:'가격과 이용 정보를 살펴보세요.',options:['가격 확인','이용 안내 확인'],cta:'여정 완료'},
  ]},
  B:{focus:0,success:2,details:['서울 · 도심 호텔','제주 · 오션뷰 숙소','부산 · 해변 리조트'],metric:'호텔 목록 진입률',image:'media/photo-1582719508461-905c673771fd.jpg',sample:{control:[120,86,64,37],treatment:[120,99,78,47]},ideas:['인기 지역 바로가기','최근 검색 지역 우선 표시','지역별 숙소 수 미리보기'],steps:[
    {id:'region',title:'호텔 지역 선택',prompt:'어느 지역의 숙소를 찾으세요?',options:['서울','제주','부산','강원'],cta:'지역 선택'},
    {id:'dates',title:'일정과 인원',prompt:'여행 조건을 정해주세요.',options:['이번 주말 · 2명','다음 주 · 2명','날짜 미정'],cta:'숙소 검색'},
    {id:'hotel_results',title:'지역별 호텔 목록',prompt:'선택한 지역의 숙소를 비교해보세요.',options:['후기 높은 순','낮은 가격순','추천순'],cta:'호텔 상세 보기'},
    {id:'hotel_detail',title:'호텔 상세',prompt:'객실과 이용 조건을 확인하세요.',options:['스탠다드 객실','디럭스 객실'],cta:'여정 완료'},
  ]},
  C:{focus:0,success:2,details:['후기 높은 순: 평점 4.8 이상 상품부터','낮은 가격순: 1박 예시 가격 기준'],metric:'상품 상세 진입률',image:'media/photo-1542314831-068cd1dbfeeb.jpg',sample:{control:[120,81,47,24],treatment:[120,97,63,32]},ideas:['후기 요약 배지','가격·평점 비교 카드','필터 선택 가이드'],steps:[
    {id:'results',title:'호텔 검색 결과',prompt:'여러 숙소 중 선택 기준을 정해보세요.',options:['추천순','후기 높은 순','낮은 가격순'],cta:'정렬 적용'},
    {id:'shortlist',title:'호텔 비교 목록',prompt:'관심 있는 호텔을 골라주세요.',options:['제주 오션뷰 스테이','서울 시티 호텔','부산 베이 리조트'],cta:'상세 보기'},
    {id:'detail',title:'호텔 상세',prompt:'가격과 객실 정보를 확인하세요.',options:['스탠다드 객실','디럭스 객실'],cta:'예약 조건 보기'},
    {id:'reserve',title:'예약 시작',prompt:'예약할 날짜와 인원을 확인하세요.',options:['내일 · 2명','이번 주말 · 2명'],cta:'여정 완료'},
  ]},
  D:{focus:1,success:2,details:['스탠다드 · 이용일 전날 18:00까지 무료 취소','디럭스 · 이용일 2일 전까지 무료 취소','조건은 실습용 예시입니다'],metric:'예약 시작률',image:'media/photo-1566073771259-6a8506099945.jpg',sample:{control:[120,91,56,34],treatment:[120,97,70,43]},ideas:['객실 카드에 무료 취소 여부','예약 버튼 옆 취소 조건 요약','취소 마감일 표시'],steps:[
    {id:'detail',title:'호텔 상세',prompt:'숙소 시설과 위치를 확인하세요.',options:['객실 보기','이용 안내 보기'],cta:'객실 선택'},
    {id:'rooms',title:'객실 선택',prompt:'원하는 객실과 취소 조건을 비교하세요.',options:['스탠다드 · 128,000원','디럭스 · 156,000원','패밀리 · 190,000원'],cta:'예약 시작'},
    {id:'review',title:'예약 정보 확인',prompt:'날짜·인원·객실을 확인하세요.',options:['예약 정보 확인','취소 조건 확인'],cta:'예약 완료'},
    {id:'complete',title:'예약 완료',prompt:'실습용 예약이 완료되었습니다.',options:['예약 내역 보기'],cta:'여정 완료'},
  ]},
  E:{focus:0,success:1,details:['뮤지컬 · 이번 주 인기 공연','콘서트 · 주말 라이브','전시·행사 · 가까운 체험'],metric:'티켓 카테고리 진입률',image:'media/photo-1459749411175-04bf5292ceea.jpg',sample:{control:[120,75,50,27],treatment:[120,94,64,34]},ideas:['장르 바로가기','이번 주 인기 공연 카드','지역 기반 티켓 추천'],steps:[
    {id:'ticket_home',title:'티켓 첫 화면',prompt:'오늘은 어떤 공연을 보고 싶으세요?',options:['뮤지컬','콘서트','전시·행사','스포츠'],cta:'장르 보기'},
    {id:'genre',title:'장르별 티켓',prompt:'관심 있는 장르를 둘러보세요.',options:['인기순','오픈 예정','할인 중'],cta:'티켓 목록 보기'},
    {id:'ticket_results',title:'공연 목록',prompt:'보고 싶은 공연을 선택하세요.',options:['뮤지컬 〈미드나잇〉','시티 나이트 콘서트','뮤지컬 〈문라이트〉'],cta:'공연 상세 보기'},
    {id:'ticket_detail',title:'공연 상세',prompt:'공연 일정과 좌석을 확인하세요.',options:['공연 정보','좌석 정보'],cta:'여정 완료'},
  ]},
  F:{focus:0,success:1,details:['인기순: 최근 조회가 많은 공연','할인 중: 현재 할인율이 있는 공연','오픈 예정: 예매 시작일 확인'],metric:'티켓 상세 진입률',image:'media/photo-1503095396549-807759245b35.jpg',sample:{control:[120,82,55,29],treatment:[120,98,69,38]},ideas:['후기·가격 비교 기준','장르별 추천 이유','오픈 예정 필터'],steps:[
    {id:'genre_results',title:'뮤지컬 카테고리',prompt:'공연을 비교하고 하나를 골라주세요.',options:['인기순','할인 중','오픈 예정'],cta:'추천 공연 보기'},
    {id:'ticket_detail',title:'티켓 상세',prompt:'관심 있는 공연의 정보를 확인하세요.',options:['뮤지컬 〈미드나잇〉','뮤지컬 〈문라이트〉','뮤지컬 〈커튼콜〉'],cta:'날짜 선택'},
    {id:'schedule',title:'공연 날짜·좌석',prompt:'관람할 회차와 좌석을 고르세요.',options:['토요일 14:00 · R석','토요일 18:00 · S석','일요일 14:00 · R석'],cta:'예매 정보 확인'},
    {id:'ticket_review',title:'예매 확인',prompt:'공연과 회차를 다시 확인하세요.',options:['예매 정보 확인'],cta:'여정 완료'},
  ]},
  G:{focus:1,success:2,details:['신규 회원 쿠폰 · 10% 할인','예시 조건: 10만 원 이상 예약 시 사용','쿠폰은 이 브라우저의 실습 여정에만 적용'],metric:'쿠폰 받기 비율',image:'media/photo-1476514525535-07fb3b4ae5f1.jpg',sample:{control:[120,87,52,22],treatment:[120,96,69,32]},ideas:['쿠폰 적용 조건 요약','쿠폰 사용 단계 안내','받을 수 있는 쿠폰 우선 표시'],steps:[
    {id:'benefits',title:'쿠폰·혜택',prompt:'예약에 쓸 수 있는 혜택을 찾아보세요.',options:['신규 회원 쿠폰','주말 숙소 쿠폰','티켓 할인 쿠폰'],cta:'쿠폰 자세히'},
    {id:'coupon_detail',title:'쿠폰 상세',prompt:'적용 조건과 사용 기한을 확인하세요.',options:['사용 조건 보기','적용 상품 보기'],cta:'쿠폰 받기'},
    {id:'coupon_claimed',title:'쿠폰 받기 완료',prompt:'쿠폰을 받았습니다. 이용할 상품을 골라보세요.',options:['숙소 상품','티켓 상품'],cta:'예약 단계로'},
    {id:'coupon_checkout',title:'예약 혜택 확인',prompt:'예약 전 혜택 적용 여부를 확인하세요.',options:['쿠폰 적용 확인'],cta:'여정 완료'},
  ]},
  H:{focus:2,success:3,details:['예약 상품 · 제주 오션뷰 스테이','이용 정보 · 내일, 2명','예시 금액 · 128,000원','실습용 취소 조건 · 이용일 전날 18:00까지 무료 취소'],metric:'예약 완료율',image:'media/photo-1533105079780-92b9be482077.jpg',sample:{control:[120,97,72,43],treatment:[120,101,82,57]},ideas:['최종 예약 요약 강조','취소·환불 안내 위치','예약 완료 버튼 문구'],steps:[
    {id:'cart',title:'장바구니',prompt:'예약할 상품을 확인하세요.',options:['제주 오션뷰 스테이 · 128,000원','서울 시티 호텔 · 96,000원'],cta:'예약 정보 입력'},
    {id:'traveler',title:'예약자 정보',prompt:'이용 날짜와 인원을 선택하세요.',options:['내일 · 2명','이번 주말 · 2명','다음 주 · 3명'],cta:'예약 확인'},
    {id:'review',title:'최종 예약 확인',prompt:'상품·날짜·인원·이용 조건을 확인하세요.',options:['예약 정보 확인','취소 조건 확인'],cta:'예약 완료'},
    {id:'complete',title:'예약 완료',prompt:'실습용 예약이 완료되었습니다.',options:['예약 내역 보기'],cta:'여정 완료'},
  ]},
};

export function funnelCounts(events,areaId){
  const scenario=journeyScenarios[areaId];
  if(!scenario)return null;
  const counts={control:scenario.steps.map(()=>new Set()),treatment:scenario.steps.map(()=>new Set())};
  const assigned=new Map();
  for(const event of events){
    if(event.area===areaId&&event.name==='funnel_step_view'&&event.previewMode==='auto'&&event.step_id===scenario.steps[scenario.focus].id&&counts[event.arm])assigned.set(event.userId,event.arm);
  }
  for(const event of events){
    if(event.area!==areaId||event.name!=='funnel_step_view'||event.previewMode!=='auto')continue;
    const arm=counts[event.arm]?event.arm:assigned.get(event.userId);
    if(!counts[arm])continue;
    const index=scenario.steps.findIndex(step=>step.id===event.step_id);
    if(index>=0)counts[arm][index].add(event.userId);
  }
  return {control:counts.control.map(set=>set.size),treatment:counts.treatment.map(set=>set.size)};
}

export function stepDropoff(counts,index){
  if(index===0||!counts[index-1])return null;
  return 1-counts[index]/counts[index-1];
}
