export interface ReviewItem {
  id: string;
  author_name: string;
  region_name: string;
  product_slug?: string;
  title: string;
  content: string;
  rating: number;
  travel_date: string;
  companions: string;
  image_url?: string;
  view_count: number;
}

export interface NoticeItem {
  id: string;
  category: "공지" | "이벤트" | "제휴혜택";
  title: string;
  summary: string;
  content: string;
  badge: string;
  is_pinned: boolean;
  published_at: string;
  view_count: number;
  image_url?: string;
  external_link?: string;
}

export interface FaqItem {
  id: string;
  category: "맞춤견적·예약" | "데이투어" | "스기노이·호텔" | "취소·변경";
  question: string;
  answer: string;
}

export interface WeatherRegion {
  region: string;
  cities: string;
  spring: { temp: string; tip: string };
  summer: { temp: string; tip: string };
  autumn: { temp: string; tip: string };
  winter: { temp: string; tip: string };
}

export const REVIEWS: ReviewItem[] = [
  {
    id: "rev-1",
    author_name: "정현",
    region_name: "큐슈",
    product_slug: "beppu-onsen-suginoi-2n3d",
    title: "3대가 함께하는 후쿠오카·벳푸 온천 효도여행, 정말 편했어요",
    content:
      "엄마, 이모들, 동생 그리고 아이들까지 총 7명이 함께 3박 4일 후쿠오카·벳푸 가족여행을 다녀왔습니다. 어른들과 초등학생 아이들이 함께하는 여행이다 보니 이동이나 식사 등 신경 쓸 부분이 많았는데, 일본스토리 단독 패키지로 전용 차량과 가이드님이 동행해 주셔서 모두가 지치지 않고 즐겼습니다. 스기노이 호텔 타나유 온천과 뷔페도 대만족이었어요!",
    rating: 5,
    travel_date: "2026-12-14",
    companions: "3대 가족 7인",
    image_url: "/images/editorial/suginoi-pool.jpg",
    view_count: 155,
  },
  {
    id: "rev-2",
    author_name: "이영혜",
    region_name: "오키나와",
    product_slug: "okinawa-relaxed-3n4d",
    title: "3대 오키나와 여행 — 막막했던 가족 일정이 완벽히 해결됐습니다",
    content:
      "지난주 일본스토리 덕분에 오키나와 여행을 즐겁게 다녀왔습니다. 3대가 함께하는 여행이라 계획 단계부터 막막했는데, 우리가 방문하고 싶은 곳만 쏙쏙 넣어 단독으로 조율해 주신 덕분에 어르신들 체력에 맞춰 여유롭게 이동할 수 있었습니다.",
    rating: 5,
    travel_date: "2026-12-13",
    companions: "3대 가족 6인",
    image_url: "/images/editorial/miyakojima-bridge.jpg",
    view_count: 177,
  },
  {
    id: "rev-3",
    author_name: "헝그니",
    region_name: "큐슈",
    product_slug: "kyushu-filial-3n4d",
    title: "후쿠오카·벳푸 효도여행 후기 (친절한 상담과 세심한 케어)",
    content:
      "2026년 12월 8~10일 후쿠오카와 벳푸 효도여행을 다녀왔습니다. 여행 계획 시점부터 담당자분의 친절한 상담과 일정 안내 덕분에 믿고 예약을 진행했고, 여행 당일부터 마지막 공항 배웅까지 가이드님이 세심하게 챙겨주셔서 부모님이 정말 행복해하셨습니다.",
    rating: 5,
    travel_date: "2026-12-12",
    companions: "부모님 동반 4인",
    image_url: "/images/editorial/yufuin-lake.jpg",
    view_count: 171,
  },
  {
    id: "rev-4",
    author_name: "구권채",
    region_name: "오사카·교토",
    product_slug: "osaka-kyoto-2n3d",
    title: "어머니 팔순 기념 오사카·교토·나라 3박 4일 단독여행",
    content:
      "어머니 팔순여행을 계획하다 알게 된 일본스토리를 통해 다녀왔습니다. 가족끼리만 다닐 수 있는 여행이라 기존 패키지 여행사에서 느끼던 강제 쇼핑이나 시간 쫓김이 전혀 없었고, 가이드님이 찍어주신 가족 사진과 맞춤 현수막이 평생 남을 선물이 되었습니다.",
    rating: 5,
    travel_date: "2026-12-09",
    companions: "팔순 가족 8인",
    image_url: "/images/editorial/hero-kyoto.jpg",
    view_count: 205,
  },
  {
    id: "rev-5",
    author_name: "이상훈",
    region_name: "홋카이도(삿포로)",
    product_slug: "hokkaido-onsen-nature-3n4d",
    title: "오랜만의 여행다운 여행 — 눈 내리는 삿포로·비에이",
    content:
      "겨울 홋카이도 렌터카 운전이 걱정되어 일본스토리 단독 일정으로 선택했는데 신의 한 수였습니다. 눈길에서도 베테랑 기사님이 안전하게 운전해 주시고, 춥지 않게 타이밍 맞춰 내려서 비에이 절경을 감상할 수 있었습니다.",
    rating: 5,
    travel_date: "2026-12-05",
    companions: "부부 & 양가 부모님",
    image_url: "/images/editorial/sapporo-otaru.jpg",
    view_count: 142,
  },
  {
    id: "rev-6",
    author_name: "박서연",
    region_name: "후쿠오카·벳푸",
    product_slug: "daytour-beppu-private-4h8h",
    title: "스기노이 숙박 중 이용한 벳푸 데이투어 8시간, 알차고 편했어요",
    content:
      "자유여행으로 스기노이 호텔만 예약했다가 이동이 걱정되어 8시간 데이투어를 추가했습니다. 호텔 로비로 시간 맞춰 픽업 오셔서 지옥온천·아프리칸 사파리·유후인까지 완벽하게 돌고 벳푸역에 내려주셔서 남은 일정도 수월했습니다.",
    rating: 5,
    travel_date: "2026-11-28",
    companions: "아이 동반 4인",
    image_url: "/images/editorial/fukuoka-yanagawa.jpg",
    view_count: 118,
  },
];

export const NOTICES: NoticeItem[] = [
  {
    id: "not-697",
    category: "이벤트",
    title: "[신규 OPEN] 이번엔 일본 소도시로 — 시즈오카·나고야 단독여행 오픈",
    summary: "가와구치호수·아타미 온천(시즈오카) 및 게로온천·시라카와고·다카야마(나고야) 우리끼리 소도시 여행 오픈 안내",
    content:
      "도쿄와 오사카를 이미 다녀오신 가족 여행객을 위해 시즈오카(가와구치호수·아타미 온천) 및 나고야(게로온천·시라카와고·다카야마) 단독 패키지 상품을 새롭게 오픈했습니다. 희망 일정과 인원에 맞춰 전용차량 맞춤 견적을 무료로 받아보세요.",
    badge: "NEW OPEN",
    is_pinned: true,
    published_at: "2026-12-03",
    view_count: 312,
    image_url: "/images/editorial/shirakawago.jpg",
  },
  {
    id: "not-672",
    category: "이벤트",
    title: "3대가 함께하는 가족여행 — 맞춤 멘트 여행 현수막 무료 제공",
    summary: "가족 단독 패키지 예약 고객께 원하는 문구를 넣은 여행 기념 현수막을 무료로 제작해 드립니다.",
    content:
      "일본스토리 가족여행 전문 브랜드만의 특별한 선물! 부모님 칠순·팔순·가족 단합 등 원하시는 문구와 가족 이름을 넣은 맞춤 여행 현수막을 출국 전 무료로 제작해 드립니다.",
    badge: "사은혜택",
    is_pinned: true,
    published_at: "2026-11-15",
    view_count: 488,
    image_url: "/images/01_html_img/001_20260127(5).jpg",
  },
  {
    id: "not-688",
    category: "공지",
    title: "[2026년 12월] 카드사 무이자 할부 안내",
    summary: "주요 신용카드사별 2~6개월 무이자 및 부분 무이자 할부 혜택을 확인하세요.",
    content:
      "2026년 12월 기준 주요 국내 신용카드(삼성·신한·KB국민·현대·롯데·하나·우리·NH농협) 결제 시 적용되는 무이자 할부 개월 수 안내입니다. 상세 조건은 결제 링크 발송 시 담당자가 함께 안내해 드립니다.",
    badge: "카드혜택",
    is_pinned: false,
    published_at: "2026-12-01",
    view_count: 240,
  },
  {
    id: "not-686",
    category: "제휴혜택",
    title: "[일본스토리 X 돈키호테] 고객 전용 최대 10%+7% 할인쿠폰",
    summary: "일본 전역 돈키호테 매장에서 면세 10% + 추가 최대 7% 할인 혜택을 받으실 수 있습니다.",
    content:
      "일본스토리 고객이라면 누구나 모바일 쿠폰 화면을 제시하여 면세 10%에 추가 최대 7%(1만엔 이상 5%, 3만엔 이상 7%) 할인 혜택을 받으실 수 있습니다.",
    badge: "제휴쿠폰",
    is_pinned: false,
    published_at: "2026-11-20",
    view_count: 615,
    image_url: "/images/01_html_img/010_quick_coupon.jpg",
    external_link: "https://japanportal.donki-global.com/coupon/?ptcd=0292000004",
  },
  {
    id: "not-679",
    category: "공지",
    title: "[안내] 우리 가족 단독여행, 자유패키지 일정 조율 가능 기간 안내",
    summary: "성수기 및 연휴 기간 단독 차량·가이드 사전 확보를 위해 출발 3~6주 전 문의를 권장합니다.",
    content:
      "단독 패키지와 프라이빗 데이투어는 팀별 전용차량과 전담 가이드를 배정해야 하므로, 주말·연휴·방학 기간에는 최소 출발 3~6주 전 맞춤견적을 접수해 주시면 원하시는 숙소(특히 스기노이 호텔)와 차량 확보가 수월합니다.",
    badge: "이용안내",
    is_pinned: false,
    published_at: "2026-10-28",
    view_count: 194,
  },
  {
    id: "not-621",
    category: "이벤트",
    title: "헌혈 인증 시 여행자 1인 3만원 할인 이벤트",
    summary: "가치여행을 실천하는 일본스토리만의 나눔 이벤트 — 헌혈증서 또는 레드커넥트 인증 시 1인 3만원 할인",
    content:
      "최근 1년 이내 헌혈 인증 내역을 상담 시 제출해 주시면 여행자 1인당 30,000원 할인 혜택을 적용해 드립니다. (일부 특가·단품 호텔 상품 제외, 상담 시 확인)",
    badge: "가치캠페인",
    is_pinned: false,
    published_at: "2026-09-10",
    view_count: 356,
  },
];

export const FAQS: FaqItem[] = [
  {
    id: "faq-1",
    category: "데이투어",
    question: "[데이투어] 예약 가능 여부 및 최종 금액은 어떻게 확인하나요?",
    answer:
      "전용 차량 및 전담 가이드 배정 여부는 현지 실시간 확인이 필요합니다. 홈페이지의 맞춤견적/상담 폼 또는 카카오톡 채널로 희망 날짜와 인원을 남겨주시면 현지 확인 후 정확한 확정 금액을 안내해 드립니다. 인원수 및 방문 관광지에 따라 최적 차량을 배정합니다.",
  },
  {
    id: "faq-2",
    category: "데이투어",
    question: "[데이투어] 벳푸 데이투어 예약 시 상품가격과 추가 선택은 어떻게 고르나요?",
    answer:
      "기본 상품가격은 전용 차량 및 가이드 요금이므로 '팀당 1개'만 선택하시면 됩니다. 관광지 입장료 등 추가 선택 옵션만 실제 탑승 인원수에 맞게 선택해 주시면 됩니다.",
  },
  {
    id: "faq-3",
    category: "데이투어",
    question: "[데이투어] 이동시간과 식사시간도 투어 시간에 포함되나요?",
    answer:
      "네, 픽업부터 샌딩까지의 이동시간과 식사시간(식사 진행 시) 모두 전체 투어 시간(4시간/8시간/9시간)에 포함됩니다. 일행분들이 원하시는 페이스로 조율 가능합니다.",
  },
  {
    id: "faq-4",
    category: "데이투어",
    question: "[데이투어] 일정표 목록에 없는 관광지도 방문할 수 있나요?",
    answer:
      "물론입니다! 단독 프라이빗 투어의 가장 큰 장점이 코스 맞춤 조율입니다. 견적 문의 시 '요청사항'란에 원하시는 장소나 맛집을 적어주시면 동선과 추가 비용 여부를 확인해 반영해 드립니다.",
  },
  {
    id: "faq-5",
    category: "스기노이·호텔",
    question: "[호텔/료칸] 스기노이 호텔 객실 가능 여부 및 소라관·니지관·호시관 차이는 무엇인가요?",
    answer:
      "소라관(2023년 오픈)은 전용 레스토랑 '테라스&다이닝 소라'와 최상층 소라유 온천을 갖춘 프리미엄 윙이며, 호시관(2025년 오픈)은 가장 최신 플래그십 동입니다. 니지관은 가성비가 우수하며 월드 뷔페 씨다팰리스를 이용합니다. 3개 동 모두 아쿠아가든·아쿠아비트·타나유 온천을 무료로 이용할 수 있습니다.",
  },
  {
    id: "faq-6",
    category: "맞춤견적·예약",
    question: "로그인 없이도 견적 문의와 예약 진행이 가능한가요?",
    answer:
      "네, 개편된 일본스토리 홈페이지는 번거로운 회원가입이나 로그인 없이 성함과 연락처만으로 맞춤견적·상담을 접수하실 수 있습니다. 접수 즉시 담당 매니저가 배정되어 안내드리며, 카카오톡 채널을 통한 실시간 1:1 상담도 가능합니다.",
  },
  {
    id: "faq-7",
    category: "맞춤견적·예약",
    question: "항공권은 직접 예매하고 현지 지상비(숙소+차량+가이드)만 진행해도 되나요?",
    answer:
      "네, 가능합니다. 보유하신 마일리지나 특가 항공권이 있으시면 현지 지상 일정만 단독 패키지로 구성해 드리며, 항공권 포함 전체 견적이 필요하신 경우에도 최적 스케줄로 함께 안내해 드립니다.",
  },
  {
    id: "faq-8",
    category: "취소·변경",
    question: "예약 확정 후 일정 변경이나 취소 요청은 어떻게 하나요?",
    answer:
      "상단 메뉴의 [맞춤견적·상담 > 취소·변경 요청] 탭에 성함·연락처·예약 상품명과 요청 사유를 남겨주시거나, 담당자 카카오톡·대표전화(02-734-6567)로 연락 주시면 국외여행 표준약관 및 특별약관 기준에 따라 신속히 처리해 드립니다.",
  },
];

export const WEATHER_REGIONS: WeatherRegion[] = [
  {
    region: "홋카이도",
    cities: "삿포로 · 비에이 · 노보리베츠",
    spring: { temp: "4°C ~ 16°C", tip: "4월 초까지 잔설이 남아 경량 패딩·바람막이 권장, 5월 벚꽃 개화" },
    summer: { temp: "17°C ~ 26°C", tip: "습도가 낮고 선선해 라벤더 시즌 최고의 피서지 (얇은 겉옷 지참)" },
    autumn: { temp: "6°C ~ 17°C", tip: "9월 말부터 빠른 단풍 시작, 일교차가 크므로 니트·트렌치코트 필수" },
    winter: { temp: "-8°C ~ 1°C", tip: "풍부한 적설량 — 방수 부츠(아이젠), 롱패딩, 방한 장갑·핫팩 필수" },
  },
  {
    region: "도쿄 · 시즈오카",
    cities: "도쿄 · 하코네 · 가와구치호",
    spring: { temp: "10°C ~ 20°C", tip: "서울보다 따뜻하고 3월 말 벚꽃 만개, 후지산 인근은 얇은 패딩 권장" },
    summer: { temp: "23°C ~ 33°C", tip: "다소 무덥고 소나기가 잦음, 통풍 좋은 옷과 양산/선글라스 준비" },
    autumn: { temp: "12°C ~ 22°C", tip: "맑고 쾌청한 날씨가 많아 후지산 조망 확률 최고 (가벼운 가디건)" },
    winter: { temp: "3°C ~ 12°C", tip: "맑고 건조하며 눈이 적음, 후지산·하코네 산간은 두꺼운 코트 필요" },
  },
  {
    region: "오사카 · 교토 · 나라",
    cities: "오사카 · 교토 · 고베 · 우지",
    spring: { temp: "11°C ~ 21°C", tip: "걷기 가장 좋은 기온, 교토 저녁 바람 대비 얇은 겉옷 준비" },
    summer: { temp: "24°C ~ 34°C", tip: "분지 지형으로 무더우니 차량 이동 시 시원한 린넨·모자 권장" },
    autumn: { temp: "12°C ~ 22°C", tip: "11월 중순~말 교토 절정의 단풍 시즌, 편한 운동화 필수" },
    winter: { temp: "3°C ~ 11°C", tip: "한국보다 온화하나 교토 사찰 실내는 서늘하므로 보온 이너 착용" },
  },
  {
    region: "큐슈 · 벳푸 · 후쿠오카",
    cities: "후쿠오카 · 벳푸 · 유후인 · 구마모토",
    spring: { temp: "12°C ~ 21°C", tip: "온천 산책하기 최적의 계절, 유후인은 아침저녁으로 선선함" },
    summer: { temp: "24°C ~ 33°C", tip: "비교적 온화한 온천 휴양, 산간 지역은 도심보다 2~3도 낮음" },
    autumn: { temp: "13°C ~ 23°C", tip: "단풍과 온천을 함께 즐기는 베스트 시즌" },
    winter: { temp: "4°C ~ 12°C", tip: "겨울에도 영하로 잘 떨어지지 않아 효도 온천여행에 가장 쾌적" },
  },
  {
    region: "나고야 · 시라카와고",
    cities: "나고야 · 게로온천 · 다카야마",
    spring: { temp: "9°C ~ 20°C", tip: "산간 지역(다카야마·시라카와고)은 도심보다 서늘해 겉옷 필요" },
    summer: { temp: "22°C ~ 32°C", tip: "고원 지대는 상대적으로 선선하여 쾌적한 산림욕 가능" },
    autumn: { temp: "10°C ~ 21°C", tip: "히다 산맥 단풍 절정, 간절기 자켓 준비" },
    winter: { temp: "0°C ~ 9°C", tip: "시라카와고 설경 시즌 — 미끄럼 방지 방한화 필수" },
  },
  {
    region: "시코쿠 · 다카마쓰",
    cities: "다카마쓰 · 나오시마 · 쇼도시마",
    spring: { temp: "11°C ~ 20°C", tip: "세토내해 바닷바람이 상쾌해 섬 투어에 최적" },
    summer: { temp: "23°C ~ 32°C", tip: "강수량이 비교적 적어 맑은 바다 감상 가능" },
    autumn: { temp: "13°C ~ 22°C", tip: "리쓰린 공원·간카케이 단풍 시즌, 걷기 편한 복장 추천" },
    winter: { temp: "4°C ~ 11°C", tip: "페리 이동 시 바닷바람 대비 방풍 자켓 권장" },
  },
  {
    region: "오키나와 · 미야코지마",
    cities: "나하 · 온나손 · 미야코 · 이시가키",
    spring: { temp: "19°C ~ 25°C", tip: "4월부터 해수욕 개장, 반팔+얇은 셔츠 조합 최적" },
    summer: { temp: "26°C ~ 32°C", tip: "강렬한 햇빛 — 래시가드·선크림·선글라스 필수" },
    autumn: { temp: "21°C ~ 28°C", tip: "10월까지도 해양 액티비티 가능한 따뜻한 가을" },
    winter: { temp: "14°C ~ 20°C", tip: "한겨울에도 18도 안팎으로 골프·효도 휴양에 최상(바람막이 1벌)" },
  },
];
