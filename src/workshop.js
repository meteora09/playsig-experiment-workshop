export const WORKSHOP_KEY = 'nol-experiment-workshop-v1';

export const workshopAreas = [
  {id:'A',name:'홈 첫 화면',team:'1팀',problem:'첫 방문자가 홈에서 상품 탐색을 시작하는 여정입니다.',hypothesis:'숙소와 티켓의 시작 경로를 분명히 보여주면 탐색 시작률이 높아진다.',change:'메인 배너 아래에 빠른 탐색 버튼을 표시',message:'숙소와 티켓, 원하는 즐거움부터 찾아보세요',support:'인기 숙소를 바로 살펴볼 수 있어요.',primary:'탐색 시작률',guardrail:'상품 상세 진입률',page:'home',action:'홈 화면 열기',event:'explore_start'},
  {id:'B',name:'호텔 지역 선택',team:'2팀',problem:'방문자가 지역을 선택한 뒤 일정과 호텔 목록으로 이동합니다.',hypothesis:'인기 지역을 먼저 제안하면 호텔 목록 진입률이 높아진다.',change:'지역 선택 화면에 인기 지역 바로가기 표시',message:'인기 지역에서 숙소를 찾아보세요',support:'서울부터 제주까지, 원하는 곳을 골라보세요.',primary:'호텔 목록 진입률',guardrail:'호텔 상세 진입률',page:'travel',category:'hotel',action:'지역 선택 열기',event:'hotel_list_open'},
  {id:'C',name:'호텔 검색 결과',team:'3팀',problem:'방문자가 호텔 목록에서 비교한 뒤 상세 화면으로 이동합니다.',hypothesis:'후기와 가격 비교 기준을 제시하면 상품 상세 진입률이 높아진다.',change:'결과 상단에 비교 안내와 정렬 바로가기 표시',message:'후기 좋은 숙소부터 살펴보세요',support:'가격과 후기를 비교해 취향에 맞는 숙소를 찾으세요.',primary:'상품 상세 진입률',guardrail:'예약 시작률',page:'list',category:'hotel',action:'호텔 목록 열기',event:'product_view'},
  {id:'D',name:'호텔 상세·객실',team:'4팀',problem:'방문자가 호텔 상세에서 객실을 선택하고 예약을 시작합니다.',hypothesis:'취소·이용 조건을 예약 버튼 가까이 보여주면 예약 시작률이 높아진다.',change:'예약 버튼 위에 취소 조건 요약 표시',message:'예약 전 취소 조건을 확인하세요',support:'상품별 취소 조건은 예약 과정에서 확인할 수 있습니다.',primary:'예약 시작률',guardrail:'예약 완료율',page:'detail',category:'hotel',action:'호텔 상세 열기',event:'booking_start'},
  {id:'E',name:'티켓 첫 화면',team:'5팀',problem:'방문자가 티켓 첫 화면에서 장르와 공연을 탐색합니다.',hypothesis:'취향별 빠른 선택을 제시하면 카테고리 진입률이 높아진다.',change:'티켓 배너 아래에 장르 바로가기 표시',message:'좋아하는 공연 장르를 바로 찾아보세요',support:'뮤지컬부터 전시까지 취향에 맞게 둘러보세요.',primary:'티켓 카테고리 진입률',guardrail:'티켓 상세 진입률',page:'ticket',action:'티켓 홈 열기',event:'ticket_category_open'},
  {id:'F',name:'티켓 카테고리',team:'6팀',problem:'방문자가 장르별 목록에서 공연을 고르고 상세를 확인합니다.',hypothesis:'추천 기준을 명시하면 티켓 상세 진입률이 높아진다.',change:'장르 목록 상단에 인기·할인 섹션 바로가기 표시',message:'이번 주 추천 공연을 비교해보세요',support:'인기 공연과 할인 중인 티켓을 살펴보세요.',primary:'티켓 상세 진입률',guardrail:'예매 정보 확인률',page:'ticket',genre:'musical',action:'뮤지컬 목록 열기',event:'ticket_detail_open'},
  {id:'G',name:'쿠폰·혜택',team:'7팀',problem:'방문자가 쿠폰 상세를 확인하고 쿠폰을 받는 여정입니다.',hypothesis:'쿠폰 사용 단계를 먼저 보여주면 쿠폰 받기 비율이 높아진다.',change:'쿠폰 상세에 사용 단계 안내 표시',message:'쿠폰을 받고 예약에서 혜택을 확인하세요',support:'받은 쿠폰은 마이페이지에서 다시 볼 수 있어요.',primary:'쿠폰 받기 비율',guardrail:'예약 혜택 확인률',page:'benefits',action:'쿠폰 화면 열기',event:'coupon_claim'},
  {id:'H',name:'예약 확인',team:'8팀',problem:'방문자가 예약자 정보를 입력한 뒤 최종 내용을 확인합니다.',hypothesis:'예약 요약과 취소 안내를 명확히 하면 예약 완료율이 높아진다.',change:'예약 확인 화면에 최종 점검 안내 표시',message:'예약 정보와 이용 조건을 한 번 더 확인해 주세요',support:'이용 날짜와 인원을 확인하고 예약을 완료하세요.',primary:'예약 완료율',guardrail:'예약 정보 입력 이탈률',page:'checkout',action:'예약 여정 열기',event:'booking_complete'},
];

export function defaultWorkshop(){
  return {selected:'A',preview:'auto',userId:'',drafts:{},events:[],results:{},metricRoles:{},step:'hypothesis'};
}
export function loadWorkshop(){
  try {const saved={...defaultWorkshop(),...JSON.parse(localStorage.getItem(WORKSHOP_KEY)||'{}')};return {...saved,userId:/^team-[a-h]-001$/i.test(saved.userId)?'':saved.userId};}
  catch {return defaultWorkshop();}
}
export function assignedArm(areaId,userId){
  const value=`${areaId}:${userId}`;let hash=2166136261;
  for(let i=0;i<value.length;i++){hash^=value.charCodeAt(i);hash=Math.imul(hash,16777619);}
  return (hash>>>0)%2===0?'control':'treatment';
}
export function getArm(workshop){return workshop.preview==='auto'?assignedArm(workshop.selected,workshop.userId):workshop.preview;}
export function resultSummary(result){
  const c=Number(result?.controlVisitors)||0, t=Number(result?.treatmentVisitors)||0;
  const cy=Number(result?.controlConversions)||0, ty=Number(result?.treatmentConversions)||0;
  if(c<=0||t<=0||cy<0||ty<0||cy>c||ty>t)return null;
  const control=cy/c, treatment=ty/t;
  return {control,treatment,difference:treatment-control,relative:control?(treatment/control-1):null};
}
