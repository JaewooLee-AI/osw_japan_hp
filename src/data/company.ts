export const COMPANY_INFO = {
  brandName: "일본스토리",
  brandEnglish: "JAPAN STORY",
  legalName: "(주)세상에 없는 세상",
  ceo: "김정식",
  businessNo: "266-88-00291",
  tourismNo: "제2015-000070호",
  ecommerceNo: "제2023-서울영등포-1307호",
  privacyOfficer: "김동현 (japan@onlytour.co.kr)",
  phone: "02-734-6567",
  email: "japan@onlytour.co.kr",
  koreaAddress: "서울시 영등포구 선유로 130 에이스3차 1105호",
  japanBranchAddress: "일본 오이타현 벳푸시 기타쥬 7-2 (7-2 Kitaju, Beppu, Oita)",
  japanBranchPhone: "+81-977-51-5538",
  deliveryNo: "Travel Service Delivery Number: No.2",
  kakaoUrl: "https://pf.kakao.com/_VjxbnC/chat",
  blogUrl: "https://blog.naver.com/only_tour",
  postUrl: "http://post.naver.com/my.nhn?memberNo=4579463",
  facebookUrl: "https://www.facebook.com/onlytour123",
  instagramUrl: "https://www.instagram.com/japan___story",
  donkiCouponUrl: "https://japanportal.donki-global.com/coupon/?ptcd=0292000004",
};

export const LEGAL_DOCUMENTS: Record<
  "standard-terms" | "privacy" | "service-terms",
  { title: string; subtitle: string; updatedAt: string; sections: { heading: string; body: string }[] }
> = {
  "standard-terms": {
    title: "국외여행 표준약관",
    subtitle: "공정거래위원회 표준약관 및 (주)세상에 없는 세상 여행계약 안내",
    updatedAt: "2026년 기준 안내",
    sections: [
      {
        heading: "제1조 (목적)",
        body: "이 약관은 (주)세상에 없는 세상(이하 '당사'라 한다)과 여행자가 체결한 국외여행계약의 세부 이행 및 준수사항을 정함을 목적으로 합니다.",
      },
      {
        heading: "제2조 (당사와 여행자 의무)",
        body: "당사는 여행자에게 안전하고 만족스러운 여행서비스를 제공하기 위하여 여행알선 및 안내·운송·숙박 등 여행계획의 수립 및 실행과정에서 맡은 바 임무를 충실히 수행하여야 합니다. 일본스토리는 노쇼핑·노옵션·노팁 원칙을 준수하며 사전에 합의된 단독 일정을 성실히 이행합니다.",
      },
      {
        heading: "제3조 (여행계약의 체결 및 확정)",
        body: "맞춤견적 상담 후 일정·숙소·전용차량 및 요금에 대해 고객과 당사가 최종 합의하고 계약금을 납입함으로써 여행계약이 성립합니다.",
      },
      {
        heading: "제4조 (여행요금의 변경 및 취소료 규정)",
        body: "출발 전 여행계약 해제 시 국외여행 표준약관 또는 사전 안내된 특별약관(스기노이 호텔·전세차량·항공 발권 조건 등)에 따라 취소 수수료가 적용됩니다. 상세 취소 기준은 견적서 발송 시 별도 고지합니다.",
      },
      {
        heading: "제5조 (여행자 보험 및 분쟁 해결)",
        body: "당사는 여행 중 발생할 수 있는 사고에 대비해 여행자보험 가입 및 SGI서울보증 기획여행 보증보험을 유지하고 있으며, 분쟁 발생 시 소비자분쟁해결기준에 따라 원만히 협의합니다.",
      },
    ],
  },
  privacy: {
    title: "개인정보처리방침",
    subtitle: "비회원 맞춤견적·상담 접수 시 수집·이용되는 개인정보 보호 기준",
    updatedAt: "2026년 12월 개편안",
    sections: [
      {
        heading: "1. 수집하는 개인정보 항목 및 목적",
        body: "개편된 일본스토리는 회원가입 없이 운영되며, [맞춤견적·여행상담·취소요청] 접수 시 상담 및 견적 회신에 필요한 최소 정보(성함, 연락처, 이메일, 희망 일정·인원)만 수집합니다.",
      },
      {
        heading: "2. 보유 및 이용 기간",
        body: "수집된 상담 내역은 여행 상담 및 계약 이행 목적 달성 후 관련 법령(전자상거래 등에서의 소비자보호에 관한 법률 등)이 정한 보존 기간 경과 시 지체 없이 파기합니다.",
      },
      {
        heading: "3. 개인정보 보호책임자 및 문의처",
        body: "개인정보보호관리자: 김동현 | 이메일: japan@onlytour.co.kr | 전화: 02-734-6567",
      },
    ],
  },
  "service-terms": {
    title: "서비스 이용약관",
    subtitle: "일본스토리 웹사이트 이용에 관한 기본 약관",
    updatedAt: "2026년 12월 개편안",
    sections: [
      {
        heading: "제1조 (적용 범위)",
        body: "본 약관은 (주)세상에 없는 세상이 운영하는 일본스토리 웹사이트에서 제공하는 상품 정보 열람, 맞춤견적 신청, 여행후기 열람·작성 등 제반 서비스의 이용 조건을 규정합니다.",
      },
      {
        heading: "제2조 (지식재산권 및 콘텐츠 이용)",
        body: "웹사이트 내 상품 일정 구성, 브랜드 로고, 이미지 및 텍스트 콘텐츠의 저작권은 당사에 귀속되며 사전 동의 없는 무단 복제·상업적 재배포를 금합니다.",
      },
      {
        heading: "제3조 (서비스 변경 및 면책)",
        body: "천재지변, 현지 기상 악화, 항공·선박 사정 등 불가항력적 사유로 일정 조정이 필요한 경우 당사는 고객에게 즉시 안내하고 최선의 대안 일정을 협의합니다.",
      },
    ],
  },
};
