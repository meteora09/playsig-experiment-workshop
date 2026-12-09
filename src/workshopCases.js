// Workshop-only synthetic examples. These are not Statsig results or live events.
export const workshopCases={
  A:{
    monitor:{code:'variant-jumping',title:'같은 사용자가 두 화면을 모두 봤어요',summary:'User ID가 바뀌며 같은 사람이 Control과 Treatment에 모두 노출됐습니다.',chart:{title:'양쪽 그룹 노출 사용자 비율',unit:'%',max:10,rows:[{label:'점검 기준',value:1,tone:'neutral'},{label:'현재 관측',value:7.8,tone:'danger'}]},reading:'7.8%가 양쪽 화면을 봤습니다. 실험 종료 전에 로그인 전후 ID 연결과 배정 로그를 확인하세요.'},
    result:{code:'identity-invalid',title:'상승했지만 효과를 확정할 수 없어요',decision:'결론 보류',chart:{title:'탐색 시작률',unit:'%',max:75,rows:[{label:'Control',value:64,tone:'control'},{label:'Treatment',value:69,tone:'treatment'}]},facts:['차이 +5%p','p값 0.02','양쪽 그룹 노출 7.8%'],reading:'수치상 차이는 분명하지만 같은 사용자가 양쪽 그룹을 경험했습니다. 배정 오류를 고친 뒤 다시 실험해야 합니다.',next:'로그인 전후 User ID와 실험 배정 고정 여부를 먼저 확인'}},
  B:{
    monitor:{code:'allocation-mismatch',title:'50:50 배정이 61:39로 갈렸어요',summary:'예상보다 많은 사용자가 Control에 배정됐습니다.',chart:{title:'실험 배정 비율',unit:'%',max:70,rows:[{label:'계획 Control',value:50,tone:'neutral'},{label:'실제 Control',value:61,tone:'danger'},{label:'실제 Treatment',value:39,tone:'treatment'}]},reading:'트래픽 분할, 대상 조건, 노출 이벤트 누락을 점검하세요. 이 상태에서 지표 차이만 비교하면 위험합니다.'},
    result:{code:'srm-invalid',title:'성과가 좋아도 배정부터 확인해야 해요',decision:'결론 보류',chart:{title:'호텔 목록 진입률',unit:'%',max:65,rows:[{label:'Control',value:52,tone:'control'},{label:'Treatment',value:57,tone:'treatment'}]},facts:['차이 +5%p','p값 0.03','배정 61:39'],reading:'Treatment가 높아 보이지만 계획한 50:50 배정이 무너졌습니다. 배정 불균형의 원인을 해결하기 전에는 출시 판단을 하지 않습니다.',next:'대상 조건과 그룹별 노출 로그를 교차 확인'},
  },
  C:{
    monitor:{code:'low-traffic',title:'계획보다 적은 사용자가 들어왔어요',summary:'7일간의 실제 대상자가 예상 규모의 절반에도 못 미칩니다.',chart:{title:'7일 누적 대상 사용자',unit:'명',max:600,rows:[{label:'계획',value:560,tone:'neutral'},{label:'실제',value:238,tone:'warning'}]},reading:'실험이 잘못됐다고 단정하기보다 대상 조건과 유입 규모를 확인하고 남은 기간을 다시 계산하세요.'},
    result:{code:'not-significant',title:'차이가 보이지만 아직 확실하지 않아요',decision:'기간 연장 검토',chart:{title:'호텔 상세 진입률',unit:'%',max:50,rows:[{label:'Control',value:39,tone:'control'},{label:'Treatment',value:41,tone:'treatment'}]},facts:['차이 +2%p','p값 0.28','계획 표본의 43%'],reading:'방향은 좋아 보이지만 통계적 유의성에 도달하지 않았고 표본도 부족합니다. 효과 없음으로 결론 내리기보다 계획한 표본까지 관찰하세요.',next:'대상 규모를 재확인하고 실험 기간을 연장할지 결정'},
  },
  D:{
    monitor:{code:'guardrail-warning',title:'예약 시작은 늘지만 완료가 줄고 있어요',summary:'취소 조건을 가까이 보여준 뒤 최종 예약 완료 비율이 낮아졌습니다.',chart:{title:'중간 점검 · 예약 완료율',unit:'%',max:40,rows:[{label:'Control',value:29,tone:'control'},{label:'Treatment',value:20,tone:'danger'}]},reading:'1차 지표만 보지 말고 실제 예약 완료와 취소 조건 확인 흐름을 함께 살펴보세요.'},
    result:{code:'guardrail-failed',title:'1차 지표가 올라도 보호 지표가 악화됐어요',decision:'출시 보류',chart:{title:'예약 여정의 두 지표',unit:'%',max:55,rows:[{label:'예약 시작 · Control',value:37,tone:'control'},{label:'예약 시작 · Treatment',value:46,tone:'treatment'},{label:'예약 완료 · Control',value:28,tone:'control'},{label:'예약 완료 · Treatment',value:21,tone:'danger'}]},facts:['예약 시작 +9%p','예약 완료 -7%p','보호 기준: 완료율 하락 3%p 이내'],reading:'버튼 클릭은 늘었지만 최종 예약은 줄었습니다. 성공 지표가 좋아도 예약 완료를 해치므로 이 안을 그대로 출시하기 어렵습니다.',next:'취소 안내의 위치와 문구를 수정해 재실험'},
  },
  E:{
    monitor:{code:'novelty-decay',title:'첫날의 반응이 점점 약해져요',summary:'장르 바로가기에 대한 초기 관심이 며칠 만에 줄었습니다.',chart:{title:'일별 카테고리 진입률 차이',unit:'%p',max:10,kind:'trend',labels:['1일','2일','3일','4일','5일','6일','7일'],values:[9,8,6,4,2,1,1]},reading:'첫날 결과만 보고 종료하지 마세요. 새 화면에 대한 호기심인지 지속적인 개선인지 더 관찰해야 합니다.'},
    result:{code:'below-mde',title:'좋은 방향이지만 목표한 개선 폭보다 작아요',decision:'추가 개선',chart:{title:'티켓 카테고리 진입률',unit:'%',max:75,rows:[{label:'Control',value:60,tone:'control'},{label:'Treatment',value:62,tone:'treatment'},{label:'사전 목표',value:65,tone:'neutral'}]},facts:['관측 차이 +2%p','목표 MDE +5%p','p값 0.08'],reading:'Treatment가 조금 높지만 사전에 의미 있다고 정한 최소 개선 폭 5%p에 못 미칩니다. 장르 바로가기의 위치나 표현을 다시 다듬는 편이 낫습니다.',next:'목표 MDE와 실제 효용을 함께 검토'},
  },
  F:{
    monitor:{code:'segment-divergence',title:'기기별 반응이 반대로 움직여요',summary:'데스크톱에서는 공연 상세 진입이 늘고, 모바일에서는 줄었습니다.',chart:{title:'기기별 티켓 상세 진입률',unit:'%',max:60,rows:[{label:'데스크톱 · Control',value:44,tone:'control'},{label:'데스크톱 · Treatment',value:53,tone:'treatment'},{label:'모바일 · Control',value:42,tone:'control'},{label:'모바일 · Treatment',value:36,tone:'danger'}]},reading:'전체 평균을 보기 전에 모바일 화면의 추천 영역 크기와 버튼 가림 여부를 QA하세요.'},
    result:{code:'segment-harm',title:'전체 평균이 모바일 악화를 가려요',decision:'모바일 수정 후 재검증',chart:{title:'티켓 상세 진입률 · 기기별',unit:'%',max:60,rows:[{label:'데스크톱 · Control',value:44,tone:'control'},{label:'데스크톱 · Treatment',value:53,tone:'treatment'},{label:'모바일 · Control',value:42,tone:'control'},{label:'모바일 · Treatment',value:36,tone:'danger'}]},facts:['전체 평균 +1.5%p','데스크톱 +9%p','모바일 -6%p'],reading:'전체 수치만 보면 작은 개선처럼 보이지만 모바일 사용자는 공연 상세에 덜 들어갑니다. 화면별 사용성 차이를 해결해야 합니다.',next:'모바일 배치와 버튼 노출을 수정하고 기기별로 재검증'},
  },
  G:{
    monitor:{code:'downstream-gap',title:'쿠폰 받기와 실제 사용이 따로 움직여요',summary:'쿠폰은 더 많이 받지만 예약 단계에서 적용하는 비율은 늘지 않습니다.',chart:{title:'쿠폰 여정 · 두 지표',unit:'%',max:50,rows:[{label:'받기 · Control',value:32,tone:'control'},{label:'받기 · Treatment',value:42,tone:'treatment'},{label:'적용 · Control',value:20,tone:'control'},{label:'적용 · Treatment',value:19,tone:'warning'}]},reading:'쿠폰 받기 이후 적용 조건을 이해하는지, 예약 화면에서 쿠폰을 찾을 수 있는지 확인하세요.'},
    result:{code:'proxy-only',title:'쿠폰은 받았지만 예약 혜택으로 이어지지 않았어요',decision:'후속 여정 개선',chart:{title:'쿠폰 여정 · 종료 결과',unit:'%',max:50,rows:[{label:'받기 · Control',value:32,tone:'control'},{label:'받기 · Treatment',value:42,tone:'treatment'},{label:'적용 · Control',value:20,tone:'control'},{label:'적용 · Treatment',value:19,tone:'warning'}]},facts:['쿠폰 받기 +10%p','예약 적용 -1%p','받기 지표 p값 0.01'],reading:'1차 지표는 개선됐지만 고객이 예약에서 혜택을 쓰지 못했습니다. 쿠폰 받기만으로 성공을 선언하기 어렵습니다.',next:'적용 가능 상품과 예약 화면의 쿠폰 안내를 개선'},
  },
  H:{
    monitor:{code:'healthy-check',title:'배정과 보호 지표가 안정적이에요',summary:'두 그룹이 거의 반반이고 예약 정보 입력 오류도 증가하지 않았습니다.',chart:{title:'중간 점검 · 입력 오류율',unit:'%',max:6,rows:[{label:'Control',value:4.2,tone:'control'},{label:'Treatment',value:4,tone:'treatment'}]},reading:'현재는 중단 신호가 없습니다. 예정한 표본과 기간을 채우고 최종 결과를 확인하세요.'},
    result:{code:'ship-candidate',title:'목표 개선 폭을 넘고 보호 지표도 지켰어요',decision:'출시 후보',chart:{title:'예약 완료율',unit:'%',max:65,rows:[{label:'Control',value:47,tone:'control'},{label:'Treatment',value:54,tone:'treatment'},{label:'사전 목표',value:52,tone:'neutral'}]},facts:['관측 차이 +7%p','목표 MDE +5%p','p값 0.01 · 입력 오류 증가 없음'],reading:'사전에 정한 개선 폭을 넘었고 통계적 유의성 및 보호 지표도 확인했습니다. 배정과 태깅 QA를 마친 뒤 출시를 검토할 수 있습니다.',next:'실제 운영 영향과 점진적 확대 계획을 확인'},
  },
};
