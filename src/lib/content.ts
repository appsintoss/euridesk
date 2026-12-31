export const B = "https://www.brabners.com";
// Brabners가 이 페이지에 거는 canonical 주소(2026-12-31 확인).
export const KOREA_DESK = B + "/services/tax/korea-desk";
export const PUBLISHED = "2026.11.16";
export const PUBLISHED_ISO = "2026-11-16";

// 각 페이지의 실제 콘텐츠 수정 커밋 날짜. 공통 레이아웃·메타 변경은 포함하지 않는다.
export const PAGE_LASTMOD: Record<string, string> = {
  "/": "2026-12-29",
  "/about": "2026-12-25",
  "/admin": "2026-12-27",
  "/contact": "2026-12-27",
  "/en": "2026-12-28",
  "/en/korea-entry-checklist": "2026-12-23",
  "/faq": "2026-11-16",
  "/info": "2026-12-27",
  "/insights": "2026-12-23",
  "/insights/uk-commercial-property-sdlt": "2026-11-16",
  "/insights/uk-tax-residency-for-korean-expats": "2026-11-16",
  "/speaking": "2026-12-25",
  "/tools": "2026-12-23",
  "/tools/residency": "2026-12-23",
  "/tools/salary": "2026-12-23",
  "/tools/sdlt": "2026-12-23",
  "/tools/uk-entry-checklist": "2026-12-23",
  "/uk-entry-check": "2026-12-23",
};

export function getPageLastmod(pathname: string): string {
  const path = pathname === "/" ? "/" : pathname.replace(/\/+$/, "");
  return PAGE_LASTMOD[path] ?? PUBLISHED_ISO;
}

const ENV_SITE_URL =
  (typeof import.meta !== "undefined" && (import.meta as unknown as { env?: Record<string, string | undefined> }).env?.["VITE_SITE_URL"]) ||
  (typeof process !== "undefined" ? process.env?.["SITE_URL"] : undefined) ||
  "";
export const SITE_URL = (ENV_SITE_URL || "https://euriyoon.com").replace(/\/+$/, "");
export const siteUrl = (path: string) => {
  const p = path.startsWith("/") ? path : `/${path}`;
  return SITE_URL + (p.endsWith("/") ? p : `${p}/`);
};
export const assetUrl = (path: string) => `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
/** public/ 정적 파일을 하위 경로(base) 기준으로 참조한다. */
export const publicPath = (path: string) => {
  const base = (typeof import.meta !== "undefined" && (import.meta as unknown as { env?: Record<string, string | undefined> }).env?.["BASE_URL"]) || "/";
  return `${base.replace(/\/+$/, "")}/${path.replace(/^\/+/, "")}`;
};
export const OG_DEFAULT = "/og/default.jpg";
export const OG_WIDTH = 1200;
export const OG_HEIGHT = 630;
export const OG_DEFAULT_ALT_KO = "윤유리 · 영국 변호사 · Brabners Korea Desk";
export const OG_DEFAULT_ALT_EN = "Euri Yoon · UK Solicitor · Brabners Korea Desk";
export const ACTIVITY_NOTICE = "한영 비즈니스·세무 강연 및 자문 활동";
export const SPEAKER_ACTIVITY = "2026년 12월 3일 한영 세미나에서 강연 — 강연 뒤 상담 문의가 이어졌습니다";
export const PROFILE_URL = B + "/people/euri-yoon";
export const YOUTUBE = "https://www.youtube.com/@solicitoreuriyoon9135";
export const LINKEDIN = "https://uk.linkedin.com/in/euri-yoon-bba2b740";
export const INSTAGRAM = "https://www.instagram.com/euriyoon/";
export const SRA_REGISTER = "https://www.sra.org.uk/consumers/register/person/?sraNumber=355297";
// 값이 확인되기 전까지는 빈 값으로 두고, 렌더링하지 않는다(수정 지시서 P0-1).
export const PROFILE_SLOTS: string[] = [];
export const PROFILE_SLOTS_EN: string[] = [];

// 2026-12-23 「정보 확인」 폼에서 윤유리 변호사님이 직접 확인·입력한 값
// (백업: projects/yoon/euridesk-profile-backup-2026-12-25.json, updated_at 2026-12-23 21:25:41Z).
// SRA 사무소 번호(officeId)는 내부용이라 사이트에 표시하지 않는다.
export const LAWYER = {
  nameKo: "윤유리",
  nameEn: "Euri Yoon",
  titleKo: "세무 파트너, 코리아데스크 헤드",
  titleEn: "Tax Partner, Head of Korea Desk",
  titleShort: "Solicitor, CTA, ACMA, MBA",
  team: "Corporate",
  credentials: "영국 공인 변호사, 세무사, 회계사 자격증 소지자",
  sraId: "355297",
  sraUrl: "https://www.sra.org.uk/solicitors-register",
} as const;

// 공식 프로필 링크 — PERSON_LD.sameAs와 llms.txt가 함께 쓴다.
export const PROFILE_LINKS = [
  { label: "Brabners 공식 프로필", url: PROFILE_URL, desc: "Brabners 공식 약력과 전문 분야." },
  { label: "LinkedIn", url: LINKEDIN, desc: "윤유리의 LinkedIn 프로필." },
  { label: "Instagram", url: INSTAGRAM, desc: "윤유리의 Instagram(@euriyoon)." },
  { label: "YouTube", url: YOUTUBE, desc: "윤유리의 YouTube 강연·세미나 채널." },
  { label: "SRA 솔리시터 등록부", url: SRA_REGISTER, desc: `영국 변호사 규제기관(SRA) 등록 정보, SRA 번호 ${LAWYER.sraId}.` },
] as const;

// 히어로 설명 문장(2026-12-27 윤유리 변호사님 확인 최종 문구)과 영문 태그라인.
export const HERO_LEAD =
  "법률, 세무, 회계 및 기업 경영을 아우르는 전문성을 바탕으로 한국 기업과 투자자 및 개인의 성공적인 영국 진출과 국경 간 비즈니스를 지원하는 영국 변호사 윤유리입니다.";
export const HERO_TAGLINE_EN = "Bridging Korea and the UK through integrated legal, tax and commercial expertise.";

// 2026-12-27 임시: Supabase(문의 폼·정보 확인·어드민) 서버 점검으로 DB를 쓰는 화면을 닫아 둔다.
// false로 되돌리면 /contact 문의 폼, /info, /admin이 한 번에 원래대로 돌아온다. (1월 10일 이후 재오픈 예정)
export const DB_MAINTENANCE_MODE = true;

// 2026-12-27 임시 직접 연락처 — Brabners 공식 프로필 페이지(brabners.com/people/euri-yoon) 기준.
// 온라인 문의 폼 점검 중에만 /contact·/info·/admin에서 사용하며, 폼을 다시 열면 이 값은 쓰지 않는다.
export const DIRECT_CONTACT = {
  email: "euri.yoon@brabners.com",
  phone: "0207 362 5900",
  phoneHref: "tel:+442073625900",
  profile: B + "/people/euri-yoon",
} as const;

// 홈 「전문 분야」 카드 4개. 이름·업무 범위·대표 업무는 윤 변호사님이 입력한 값.
// property 분야명은 입력이 비어 있어 기존 이름을 유지한다.
export const PRACTICE_AREAS = [
  {
    icon: "building",
    title: "영국 기업 진출 및 투자 자문 UK Market Entry & Business Investment",
    en: "UK market entry and business investment",
    summary: "한국 기업의 영국 시장 진출, 투자 및 사업 확장에 필요한 법률·세무 전략과 최적의 사업 및 지배구조 설계를 자문합니다. 브라브너스의 각 분야 전문 변호사들과 협력하여 법인 설립부터 사업 운영 및 성장에 이르기까지 종합적인 법률 서비스를 제공합니다.",
    examples: "",
    to: "/tools/uk-entry-checklist/",
  },
  {
    icon: "tax",
    title: "영국 세무 및 국제조세",
    en: "UK tax and international tax",
    summary: "다국적 기업과 개인 고객을 대상으로 영국 법인세, 소득세, 부가가치세 및 국제조세 관련 절세 전략과 세무 리스크 관리에 대한 자문을 제공합니다. 한영 이중과세방지협정, 해외 주재원·출장자 및 경영진의 세무, 사회보장세와 국제 자산 관련 세무 문제를 종합적으로 자문합니다.",
    examples: "국제조세 및 이중과세방지협정, 주재원·출장자 세무, 기업 및 개인 절세 전략",
    to: "/insights/uk-tax-residency-for-korean-expats/",
  },
  {
    icon: "property",
    title: "영국 부동산 법률·세무",
    en: "UK property law and tax",
    summary: "영국 상업용 및 주거용 부동산의 투자, 개발, 보유 및 매각에 따른 법률·세무 문제를 자문하고 세무 효율적인 투자구조를 설계합니다. 부동산 거래세(SDLT), 부가가치세(VAT), 자본이득세(CGT) 및 자본공제(Capital Allowances)를 종합적으로 고려하여 투자자의 세무 부담을 최적화합니다.",
    examples: "부동산 투자·개발 구조 설계, SDLT 및 VAT 자문, 부동산 보유·매각 관련 절세 전략",
    to: "/insights/uk-commercial-property-sdlt/",
  },
  {
    icon: "globe",
    title: "기업 인수합병(M&A) 및 기업 구조조정",
    en: "M&A and corporate restructuring",
    summary: "영국 및 국제 기업 인수합병, 사모펀드 투자, 기업 구조조정, 기업 분할 및 지분 거래와 관련하여 세무 효율적인 거래구조를 설계하고 자문합니다. 세무 실사, 거래계약상 세무 리스크 관리, 경영진 및 임직원 주식보상제도 등 거래 전반에 걸쳐 전략적인 세무 자문을 제공합니다.",
    examples: "M&A 거래구조 및 세무 실사, 기업 구조조정 및 지분 거래, 주식보상제도 및 경영진 인센티브",
    to: "/contact/",
  },
] as const;

// 추가 분야(체크): 상속·증여, HMRC 조사·분쟁, 기타.
// 기타 문구는 저장 시 100자 제한에서 '…국제 자산관리 및 영국'이 잘려 있어, 완결된 항목까지만 게시하고 잘린 끝은 뺀다.
export const EXTRA_AREAS = ["상속·증여", "HMRC 조사·분쟁"] as const;
export const EXTRA_AREAS_OTHER =
  "임직원 주식보상제도(EMI, Share Incentive Schemes), 스타트업 및 벤처기업 투자 세제(EIS/SEIS), 기업 승계 및 Exit 전략";

// 홈 Korea Desk 패널의 고정 문구 3개. 첫째·둘째는 그대로, 셋째는 확인 답(영국 공인 변호사, 세무사, 회계사 자격증 소지자)으로 교체.
export const KOREA_DESK_POINTS = [
  "20년 이상 한국 기업·투자자 자문 경험",
  "한국어·영어 구사",
  LAWYER.credentials,
] as const;
export const KOREA_ENTRY = [
  ["Business model and market access", "Identify your proposed activities, customers and sector. Confirm whether licences, approvals or foreign-investment restrictions require local review."],
  ["Entity, branch or liaison office", "Compare the intended activities, liability, governance and registration requirements of potential structures with Korean advisers; do not assume every structure can conduct the same activities."],
  ["Investment, registration and banking", "Review any applicable foreign-investment or foreign-exchange reporting, company registration and bank onboarding requirements before transferring funds."],
  ["Tax, VAT and cross-border payments", "Assess corporate tax, VAT, withholding tax, permanent-establishment exposure and transfer pricing. Check treaty eligibility for your circumstances rather than assuming relief applies."],
  ["People, immigration and payroll", "Review local employment terms, payroll, social insurance and immigration requirements for local hires and overseas secondees."],
  ["Contracts, intellectual property and data", "Review customer and supplier terms, IP protection and Korean privacy requirements, including any cross-border data transfers."],
  ["Premises, imports and operations", "Check leases, zoning or permits where relevant, and customs and product requirements for any goods imported into Korea."],
  ["Local advisers and ongoing compliance", "Identify Korean legal, tax and accounting advisers and map filing responsibilities. Confirm the scope of any Brabners involvement through Korea Desk and formal engagement."],
] as const;
export const DISCLAIMER_KO = "본 사이트의 정보와 계산 결과는 일반 참고용이며, Brabners의 공식 수임·선임(Official Engagement) 절차를 거치지 않은 법률·세무 자문이 아닙니다. 개별 사안은 전문가 및 Brabners Korea Desk를 통해 상담하시기 바랍니다.";
export const DISCLAIMER_EN = "The information and calculation results on this site are indicative and for general reference only. They do not constitute legal or tax advice provided under Brabners’ Official Engagement procedures and should not be relied upon as such. Outcomes depend on individual circumstances; please consult a professional and Brabners Korea Desk before acting. Accessing this site or using its tools does not establish a solicitor–client relationship.";

export const SPEAKING_TOPICS = [
  {
    id: "A", title: "영국 법인 vs 지사, 설립 전 반드시 체크할 세무·지배구조 5가지", minutes: 45,
    audience: "예비 진출 기업·스타트업·VC",
    points: [
      "① 법인(자회사)과 지사의 선택: 책임 범위와 영국 과세는 어떻게 달라지나요?",
      "② 설립 전 지배구조: 이사·주주 구성과 의사결정 권한은 어떻게 정하나요?",
      "③ 법인세·VAT 등록과 ④ 본사 거래·이전가격: 무엇을 미리 준비해야 하나요?",
      "⑤ 투자·이익 송금 구조: 배당·이자·사용료와 한영 조세조약 적용 시 확인할 사항은 무엇인가요?",
    ],
  },
  {
    id: "B", title: "영국 주재원·원격근무자 세금과 한영 이중과세 함정", minutes: 45,
    audience: "주재원·HR 담당자",
    points: [
      "183일 미만 체류해도 영국 세무 거주자가 될 수 있나요? SRT와 연결고리 테스트",
      "한국 급여와 영국 원격근무 소득은 어디에서 과세되나요? 근무지와 거주지의 구분",
      "양국에서 과세되는 경우 한영 조세조약과 외국납부세액 공제는 어떻게 검토하나요?",
      "파견 전 HR이 확인할 PAYE·National Insurance·급여 패키지와 기록 관리 항목은 무엇인가요?",
    ],
  },
  {
    id: "C", title: "영국 상업용 부동산(SDLT·VAT) 및 기업 인수 시 세무 실사 포인트", minutes: 60,
    audience: "투자·부동산 담당자·자산가",
    points: [
      "상업용·혼합용 부동산 매입 시 SDLT 구간 세율과 신고 기한은 어떻게 적용되나요?",
      "VAT 부과 여부와 매입 법인 구조는 총 취득 비용과 임대 수익 과세에 어떤 영향을 주나요?",
      "기업 인수 전 미납 세금·HMRC 조사·VAT·고용세·이전가격 위험을 어떻게 점검하나요?",
      "실사 결과를 인수 계약의 세무 보장·보상과 인수 후 구조조정에 어떻게 반영하나요?",
    ],
  },
] as const;

export function speakingOutline(topic: (typeof SPEAKING_TOPICS)[number]) {
  return [`주제 ${topic.id}: ${topic.title}`, `연사: 윤유리 · Brabners ${LAWYER.titleKo}`, `권장 시간: ${topic.minutes}분`, `추천 대상: ${topic.audience}`, "핵심 질문·내용:", ...topic.points.map((point) => `- ${point}`), `강연·세미나 섭외 문의: ${KOREA_DESK}`].join("\n");
}
export type QA = [string, string];

export const FAQ: QA[] = [
  ["영국에 한국 법인을 세우려면 지점과 자회사 중 무엇이 좋나요?", "사업 규모, 책임 범위, 세무 처리, 한국 본사와의 거래 구조에 따라 달라집니다. 자회사는 별도 법인으로 책임이 분리되고, 지점은 본사의 일부로 취급됩니다. 진출 전에 두 형태의 세무와 설립 절차를 비교해 보는 것이 좋습니다."],
  ["영국 주재원은 한국과 영국에서 이중으로 세금을 내나요?", "영국 거주자 여부와 한국 거주자 여부, 소득의 종류에 따라 달라집니다. 한영 조세조약과 외국납부세액 공제로 이중과세를 줄일 수 있는 경우가 많으나 개별 확인이 필요합니다."],
  ["영국 세무연도는 언제인가요?", "매년 4월 6일부터 다음 해 4월 5일까지입니다."],
  ["영국 상업용 부동산 매수 시 SDLT는 얼마인가요?", "비주거용은 £150,000까지 0%, £150,001~£250,000 2%, £250,000 초과분 5%입니다. 자세한 예시는 Insights의 SDLT 글을 참고하세요."],
  ["HMRC로부터 서신을 받으면 어떻게 해야 하나요?", "서신의 종류와 회신 기한을 먼저 확인하고, 기한 내에 대응할 수 있도록 전문가 검토를 받는 것이 안전합니다. 기한 도과는 불이익으로 이어질 수 있습니다."],
  ["영국 회사를 인수할 때 세무 실사에서는 무엇을 보나요?", "세무 구조, 미납 세금과 HMRC 조사 이력, VAT와 법인세 신고, 고용세와 주식 보상, 관계회사 거래(이전가격), 인수 후 구조조정 가능성 등을 주로 검토합니다."],
  ["영국과 한국에 자산이 있는 경우 상속은 어떻게 되나요?", "자산 위치, 상속인과 피상속인의 거주지, 국적에 따라 양국의 상속·증여 과세가 달라질 수 있습니다. 두 나라 규정을 함께 보는 검토가 필요합니다."],
  ["한국어로 상담받을 수 있나요?", "네. Brabners Korea Desk를 통해 한국어로 영국 법률·세무 문의를 안내받을 수 있습니다."],
];

export const ENTRY: [string, string][] = [
  ["진출 형태를 정했다 (지점, 자회사, JV 중)", "진출 형태에 따라 영국 세무 취급과 책임 범위가 달라집니다."],
  ["영국 법인 설립 절차와 일정을 파악했다", "등록 절차, 이사 및 주주 요건, 등록 주소 등을 확인하세요."],
  ["법인세와 VAT 등록 필요 여부를 검토했다", "사업 규모와 활동에 따라 등록 시점이 달라질 수 있습니다."],
  ["직원 고용과 급여 처리 체계를 준비했다", "고용 계약, 급여 원천징수, 연금 등 고용 의무를 확인하세요."],
  ["한국 파견 직원의 비자와 세무를 검토했다", "세무 거주자 여부와 이중과세를 함께 보세요."],
  ["한국 본사와의 거래(이전가격)를 검토했다", "관계회사 거래는 가격 근거와 문서화가 필요할 수 있습니다."],
  ["한영 조세조약 적용을 확인했다", "배당, 이자, 사용료 송금 시 세무 부담에 영향을 줍니다."],
  ["영국 현지 회계·법률 자문 체계를 정했다", "초기에 담당 전문가를 정해 두면 의사결정이 빨라집니다."],
];

export const TOOLS = [
  { to: "/tools/salary/", icon: "salary", t: "영국 급여 실수령액 계산기", d: "연봉에서 소득세와 NI를 뺀 대략적인 실수령액", time: "약 1분", action: "계산하기", detail: "세전 연봉만 넣으면 2026/27 소득세, National Insurance, Personal Allowance를 반영한 연·월 실수령액을 추정합니다.", related: "/insights/uk-tax-residency-for-korean-expats/", relatedLabel: "영국 주재원 세무 거주자 판단 기준" },
  { to: "/tools/sdlt/", icon: "sdlt", t: "상업용 부동산 SDLT 계산기", d: "매매가 기준 SDLT 세액 추정", time: "약 1분", action: "계산하기", detail: "매매가(£)로 잉글랜드·북아일랜드 비주거용 부동산 SDLT 세액과 실효세율을 추정합니다.", related: "/insights/uk-commercial-property-sdlt/", relatedLabel: "영국 상업용 부동산 SDLT 세율과 계산 예시" },
  { to: "/tools/residency/", icon: "residency", t: "영국 세무 거주자 자가진단 (SRT)", d: "자동 해외 거주·자동 영국 거주·유대 관계 3단계 점검", time: "약 3분", action: "진단하기", detail: "HMRC RDR3의 3단계 테스트를 질문으로 간이 점검합니다. 답변은 브라우저에서만 사용하며 저장하지 않습니다.", related: "/insights/uk-tax-residency-for-korean-expats/", relatedLabel: "영국 주재원 세무 거주자 판단 기준" },
  { to: "/tools/uk-entry-checklist/", icon: "checklist", t: "영국 진출 체크리스트", d: "준비 항목 점검과 추가 확인 사항", time: "약 2분", action: "점검하기", detail: "진출 형태, 법인 설립, 법인세·VAT, 고용, 파견 직원 세무 등 8개 항목을 점검하고 남은 확인 사항을 정리합니다.", related: "/faq/", relatedLabel: "자주 묻는 질문" },
] as const;

export const COLUMNS = {
  residency: {
    to: "/insights/uk-tax-residency-for-korean-expats/" as const,
    t: "영국 주재원은 영국에서 세금을 내야 하나요? 세무 거주자 판단 기준",
    s: "주재원 · 글로벌 모빌리티",
    chip: "주재원 · 글로벌 모빌리티",
    tone: "navy",
    og: "/og/residency.jpg",
    summary: "SRT 3단계와 183일 기준, 연결고리 테스트까지 한국 주재원의 영국 세무 거주자 판단을 정리했습니다.",
    desc: "영국 Statutory Residence Test(SRT) 3단계와 183일 기준, 한영 조세조약까지 한국 주재원의 영국 세무 거주자 판단을 정리했습니다.",
    ans: "영국 세금은 먼저 “영국 세무 거주자인가”로 갈립니다. 영국은 Statutory Residence Test(SRT)라는 3단계 기준으로 판단하며, 한 세무연도(4월 6일~다음 해 4월 5일) 동안 영국에 183일 이상 머물면 원칙적으로 거주자로 봅니다. 그보다 짧게 머물러도 가족, 주거, 근무 등의 연결고리에 따라 거주자가 될 수 있습니다.",
    ap: "적용 기준: 2026/27 세무연도 · 영국 세법 기준",
    faq: [
      ["영국에 183일 미만 머물면 비거주자인가요?", "아닙니다. 183일 미만이어도 가족, 주거, 근무 연결고리에 따라 거주자가 될 수 있습니다."],
      ["세무연도는 언제 시작하나요?", "매년 4월 6일에 시작해 다음 해 4월 5일에 끝납니다."],
      ["파견 중 한국 급여도 영국에서 과세되나요?", "근무지, 거주 여부, 조세조약에 따라 달라집니다. 개별 사안 검토가 필요합니다."],
    ] as QA[],
    src: [
      ["HMRC Statutory Residence Test guidance (RDR3)", "https://www.gov.uk/government/publications/rdr3-statutory-residence-test-srt"],
      ["Brabners: Managing Tax Risks for Internationally Mobile Employees", B + "/insights/corporate/managing-tax-risks-for-internationally-mobile-employees-6-practical-steps-for-employers"],
    ] as [string, string][],
  },
  sdlt: {
    to: "/insights/uk-commercial-property-sdlt/" as const,
    t: "영국 상업용 부동산을 사면 SDLT는 얼마인가요? 세율과 계산 예시",
    s: "부동산 · 세금",
    chip: "부동산 · 세금",
    tone: "gold",
    og: "/og/sdlt.jpg",
    summary: "잉글랜드·북아일랜드 상업용 부동산 SDLT 세율(0%/2%/5%)과 £1,000,000 매입 계산 예시.",
    desc: "잉글랜드·북아일랜드 상업용 부동산 SDLT 세율(0%/2%/5%)과 £1,000,000 매입 계산 예시, 한국 투자자 확인 사항.",
    ans: "잉글랜드와 북아일랜드에서 상업용(비주거용·혼합용) 부동산을 사면 Stamp Duty Land Tax(SDLT)가 구간별로 부과됩니다. 현재 세율은 15만 파운드까지 0%, 15만 파운드 초과~25만 파운드 2%, 25만 파운드 초과분 5%이며, 각 구간 금액에 해당 세율을 적용합니다. 취득일(완료일)부터 14일 안에 신고·납부합니다.",
    ap: "적용 기준: 2026/27 · 잉글랜드·북아일랜드 · 비주거용 부동산 매매",
    faq: [
      ["SDLT는 누가 내나요?", "원칙적으로 매수인이 부담하며, 신고·납부 기한은 완료일로부터 14일입니다."],
      ["혼합용 부동산은 어떤 세율인가요?", "주거용과 비주거용이 섞인 경우 비주거용(혼합용) 세율 대상이 될 수 있어 구조에 따른 확인이 필요합니다."],
      ["SDLT가 영국 전역에 적용되나요?", "아닙니다. 잉글랜드와 북아일랜드 대상이며, 스코틀랜드와 웨일스는 별도 세목이 있습니다."],
    ] as QA[],
    src: [["GOV.UK: SDLT non-residential and mixed rates", "https://www.gov.uk/stamp-duty-land-tax/nonresidential-and-mixed-rates"]] as [string, string][],
  },
};
export type Column = (typeof COLUMNS)[keyof typeof COLUMNS];

export const BRABNERS_POSTS = [
  ["Cross-Border Executive Appointments: Key UK Tax & Corporate Considerations", "2026.3.16", "/insights/corporate/cross-border-executive-appointments-key-uk-tax-corporate-considerations"],
  ["BlueCrest Supreme Court Judgment: LLP Salaried Member Rules", "2026.7.13", "/insights/corporate-tax/bluecrest-supreme-court-judgment-what-llps-need-to-know-about-the-salaried-member-rules"],
  ["Employment-Related Securities Returns Explained", "2026.4.15", "/insights/corporate/employment-related-securities-returns-explained"],
  ["Managing Tax Risks for Internationally Mobile Employees", "2026.3.9", "/insights/corporate/managing-tax-risks-for-internationally-mobile-employees-6-practical-steps-for-employers"],
  ["Autumn Budget 2025: What International Businesses Need to Know", "2026.3.2", "/insights/corporate/autumn-budget-2025-what-international-businesses-need-to-know-about-uk-tax-changes"],
];

export const PERSON_ID = assetUrl("/#person");
export const WEBSITE_ID = assetUrl("/#website");
export const SITE_NAME = "윤유리 | 영국 변호사 · 한영 국제 법률·세무";
// Brabners 공식 사이트(brabners.com)가 배포하는 B 마크(512×512 PNG, 2026-12-31 200 확인).
export const BRABNERS_LOGO = B + "/meta/default/web-app-manifest-512x512.png";
export const BRABNERS_SAME_AS = [
  "https://www.linkedin.com/company/brabners",
  "https://twitter.com/BrabnersLLP",
  "https://www.instagram.com/brabners/",
  "https://www.youtube.com/@BrabnersLLP",
];
export const WEBSITE_LD = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": WEBSITE_ID,
  url: siteUrl("/"),
  name: SITE_NAME,
  inLanguage: ["ko", "en"],
  publisher: { "@id": PERSON_ID },
};
export const PERSON_LD = {
  "@type": "Person",
  "@id": PERSON_ID,
  name: "Euri Yoon",
  alternateName: ["윤유리", "윤유리 변호사", "Yuri Yoon"],
  identifier: { "@type": "PropertyValue", propertyID: "SRA Number", value: LAWYER.sraId },
  url: siteUrl("/"),
  image: assetUrl("/og/profile.jpg"),
  jobTitle: LAWYER.titleEn,
  description: "Euri Yoon is a Solicitor and Tax Partner at Brabners and Head of Korea Desk, advising on UK–Korea legal and tax matters.",
  hasCredential: [
    { "@type": "EducationalOccupationalCredential", name: "Solicitor" },
    { "@type": "EducationalOccupationalCredential", name: "CTA" },
    { "@type": "EducationalOccupationalCredential", name: "ACMA" },
    { "@type": "EducationalOccupationalCredential", name: "MBA" },
  ],
  memberOf: [
    { "@type": "Organization", name: "The Law Society of England and Wales" },
    { "@type": "Organization", name: "Chartered Institute of Taxation (CIOT)" },
    { "@type": "Organization", name: "Chartered Institute of Management Accountants (CIMA)" },
  ],
  knowsLanguage: ["ko", "en"],
  knowsAbout: ["UK tax", "Statutory Residence Test", "SDLT", "UK market entry", "Korea–UK double taxation", "UK corporate tax"],
  worksFor: { "@type": "Organization", name: "Brabners", url: B },
  sameAs: [B + "/people/euri-yoon", LINKEDIN, INSTAGRAM, YOUTUBE, SRA_REGISTER],
};

// Brabners Korea Desk 공식 페이지(brabners.com)에 게시된 값만 사용한다.
export const KOREA_DESK_LD = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": assetUrl("/#korea-desk"),
  name: "Brabners Korea Desk",
  url: KOREA_DESK,
  parentOrganization: { "@type": "Organization", name: "Brabners", url: B },
  areaServed: [{ "@type": "Country", name: "United Kingdom" }, { "@type": "Country", name: "South Korea" }],
  availableLanguage: ["Korean", "English"],
  telephone: "+44 333 004 4488",
  email: "hello@brabners.com",
  sameAs: [KOREA_DESK, B + "/people/euri-yoon"],
};

export const breadcrumbLd = (items: [string, string][]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: items.map(([name, path], index) => ({ "@type": "ListItem", position: index + 1, name, item: siteUrl(path) })),
});

/** 사실 확인이 필요한 수치·기관·강연 정보. 사이트와 Brabners 공식 Korea Desk 페이지에 있는 값만 둔다. */
export const TRUST_STATS = [
  { value: 20, suffix: "+년", label: "한국 기업·투자자 자문 경험", note: "Brabners Korea Desk 공식 페이지 기준" },
  { value: 3, suffix: "개 자격", label: "영국 변호사·CTA·ACMA", note: "영국 공인 변호사·세무사(CTA)·관리회계사(ACMA)" },
  { value: 4, suffix: "개", label: "무료 계산·점검 도구", note: "브라우저에서만 계산·저장 안 함" },
  { value: 2, suffix: "개 언어", label: "한국어·영어 상담", note: "상담·안내 지원" },
] as const;

export const TRUST_STATS_EN = [
  { value: 20, suffix: "+ years", label: "Advising Korean businesses and investors", note: "Based on the Brabners Korea Desk page" },
  { value: 3, suffix: "qualifications", label: "UK solicitor, CTA and ACMA", note: "Solicitor, Chartered Tax Adviser and Chartered Management Accountant" },
  { value: 4, suffix: "free tools", label: "Calculators and checklists", note: "Runs in your browser; nothing is stored" },
  { value: 2, suffix: "languages", label: "Korean and English", note: "Support in either language" },
] as const;

// 홈 「이런 분께 도움이 됩니다」 3카드. 각 카드의 링크는 이미 공개된 안내 페이지로만 연결한다.
export const AUDIENCES_KO = [
  {
    icon: "building",
    title: "영국 법인·지사 설립을 준비하는 한국 기업",
    body: "법인과 지사 중 어떤 형태가 맞는지, 설립 전에 세무·지배구조부터 점검합니다.",
    to: "/tools/uk-entry-checklist/",
    linkLabel: "영국 진출 체크리스트 보기",
  },
  {
    icon: "people",
    title: "영국에 파견되는 주재원·원격근무자와 가족",
    body: "세무 거주자 판단과 한영 이중과세 문제를 파견 전에 함께 검토합니다.",
    to: "/insights/uk-tax-residency-for-korean-expats/",
    linkLabel: "세무 거주자 판단 기준 보기",
  },
  {
    icon: "property",
    title: "영국 부동산에 투자하는 개인·기업",
    body: "상업용·주거용 부동산의 매입부터 보유, 매각까지 세금 문제를 함께 검토합니다.",
    to: "/insights/uk-commercial-property-sdlt/",
    linkLabel: "SDLT 세율과 계산 예시 보기",
  },
] as const;

export const AUDIENCES_EN = [
  {
    icon: "building",
    title: "Korean companies setting up a UK company or branch",
    body: "Review the choice between a company and a branch, and the tax and governance points to settle before incorporation.",
    to: "/en/korea-entry-checklist/",
    linkLabel: "Korea entry checklist",
  },
  {
    icon: "people",
    title: "Seconded and remote employees moving to the UK with family",
    body: "Review UK tax residency and Korea–UK double taxation before the move.",
    to: "/contact/",
    linkLabel: "Ask about UK tax residency",
  },
  {
    icon: "property",
    title: "Individuals and companies investing in UK property",
    body: "Review the tax issues across buying, holding and selling commercial or residential property.",
    to: "/contact/",
    linkLabel: "Discuss a property investment",
  },
] as const;

// 홈 「상담 진행 방식」 4단계.
export const PROCESS_STEPS = [
  { num: "01", kicker: "문의", title: "문의 남기기", body: "상담 문의 페이지에서 상황을 간단히 적어 보내 주세요.", cta: { label: "상담 문의 페이지", to: "/contact/" } },
  { num: "02", kicker: "검토", title: "사전 검토", body: "보내 주신 상황과 자료를 먼저 확인합니다." },
  { num: "03", kicker: "상담", title: "상담 (한국어·영어)", body: "한국어 또는 영어로 상담을 진행합니다." },
  { num: "04", kicker: "안내", title: "자문 범위와 진행 방향 안내", body: "필요한 자문의 범위와 다음 단계를 정리해 안내합니다." },
] as const;

export const PROCESS_STEPS_EN = [
  { num: "01", kicker: "Enquiry", title: "Get in touch", body: "Use the contact page to send a brief outline of your situation.", cta: { label: "Contact page", to: "/contact/" } },
  { num: "02", kicker: "Review", title: "Initial review", body: "We first review the circumstances and documents you send." },
  { num: "03", kicker: "Consultation", title: "Consultation (Korean or English)", body: "The consultation is held in Korean or English." },
  { num: "04", kicker: "Next steps", title: "Scope and next steps", body: "We set out the scope of advice needed and the direction for the next steps." },
] as const;

export const CTA_BAND = {
  title: "영국 진출, 첫 단추부터 함께 점검하세요.",
  body: "한국어 또는 영어로 상담합니다. 법인 설립, 세무 거주자, 부동산, M&A까지 한 자리에서 검토합니다.",
  primary: "영국 진출 상담 문의",
  secondary: "유튜브 채널",
} as const;

export const CTA_BAND_EN = {
  title: "Start your UK plans with a first review.",
  body: "Consultations are available in Korean or English — company setup, tax residency, property and M&A can be reviewed together.",
  primary: "Enquire about the UK",
  secondary: "YouTube channel",
} as const;
// 기관·매체 6곳(윤 변호사님 확인). 로고는 쓰지 않고 이름만 글자로 표기한다(KOCHAM은 로고 사용 '확인 필요').
export const TRUST_MEDIA = [
  { name: "KOCHAM", relation: "강연" },
  { name: "Korea Weekly", relation: "칼럼" },
  { name: "Brabners LLP", relation: "소속" },
  { name: "The Law Society of England and Wales 잉글랜드 및 웨일스 법률협회", relation: "소속" },
  { name: "Chartered Institute of Taxation (CIOT) 영국 공인세무사 협회 · CTA", relation: "소속" },
  { name: "Chartered Institute of Management Accountants (CIMA) 영국 공인관리회계사 협회 · ACMA", relation: "소속" },
] as const;

export const faqLd = (f: QA[]) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: f.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
});

export function pageHead(
  title: string,
  description: string,
  path: string,
  scripts: object[] = [],
  opts: { image?: string; imageAlt?: string; type?: "website" | "article"; locale?: string } = {},
) {
  const isEnglish = path === "/en" || path.startsWith("/en/");
  const image = assetUrl(opts.image ?? OG_DEFAULT);
  const imageAlt = opts.imageAlt ?? (isEnglish ? OG_DEFAULT_ALT_EN : OG_DEFAULT_ALT_KO);
  const locale = opts.locale ?? (isEnglish ? "en_GB" : "ko_KR");
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: opts.type ?? "website" },
      { property: "og:url", content: siteUrl(path) },
      { property: "og:image", content: image },
      { property: "og:image:width", content: String(OG_WIDTH) },
      { property: "og:image:height", content: String(OG_HEIGHT) },
      { property: "og:image:alt", content: imageAlt },
      { property: "og:locale", content: locale },
      { property: "og:locale:alternate", content: isEnglish ? "ko_KR" : "en_GB" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      { name: "twitter:image", content: image },
      { name: "twitter:image:alt", content: imageAlt },
    ],
    links: [
      { rel: "canonical", href: siteUrl(path) },
      ...languageAlternates(path).map(([hrefLang, alternatePath]) => ({ rel: "alternate", hrefLang, href: siteUrl(alternatePath) })),
    ],
    scripts: scripts.map((o) => ({ type: "application/ld+json", children: JSON.stringify(o) })),
  };
}

export function languageAlternates(path: string): [string, string][] {
  if (path === "/" || path === "/en") return [["ko", "/"], ["en", "/en"], ["x-default", "/"]];
  if (path.startsWith("/en/")) return [["en", path]];
  return [["ko", path]];
}
