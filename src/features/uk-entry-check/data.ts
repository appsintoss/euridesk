import type { Q, Flag, FlagCode, Card, GradeKey, StructureKey, ChecklistRow, CompleteAnswers } from "./types";

export const AS_OF = "2026-11-21";
export const AS_OF_LABEL = "2026년 11월 21일";

export const CALENDLY_URL = "https://calendly.com/REPLACE-WITH-KOREA-DESK/15min"; // 배포 전 실제 링크로 교체
export const PRIVACY_URL = "/privacy";       // 실제 개인정보 처리 안내 주소로 교체
export const REPORT_ENDPOINT = "";           // 비어 있으면 이메일 수신 UI를 숨긴다 (2단계에서 Edge Function 주소)
export const STORAGE_KEY = "ukEntryTrack1.v1";

export const QUESTIONS: Q[] = [
  { id: "q1", max: 25,
    title: "영국에서 하려는 일은 어디까지 와 있습니까?",
    helper: "계약과 거래의 진행 상황을 기준으로 고르십시오.",
    options: [
      { id: "A", label: "바이어·파트너와 계약이 임박했고, 현지 거점이 필요하다", note: "서명 일정이 기준이 됩니다.", points: 25,
        report: "지금은 설립 형태를 정하는 시점입니다. 이 결정이 이후 세무와 비자 선택을 묶습니다." },
      { id: "B", label: "이미 수출·거래가 있고, 거점 확장을 검토 중이다", note: "지금 구조를 유지할지가 첫 갈림길입니다.", points: 20,
        report: "기존 거래 구조를 유지하면서 법인을 세울지, 지점으로 갈지가 첫 갈림길입니다." },
      { id: "C", label: "시장 조사·바이어 발굴 단계다", note: "확인할 항목이 남아 있습니다.", points: 12,
        report: "아직 법인을 세우기 전에 확인해야 할 것이 있습니다. 순서를 바꾸면 비용이 두 배가 됩니다." },
      { id: "D", label: "아직 계획 단계이고 영국 진출 시점은 정하지 않았다", note: "시점을 정하기 전 점검이 먼저입니다.", points: 5,
        report: "지금 단계에서는 설립보다 준비 항목 점검이 먼저입니다." },
    ] },
  { id: "q2", max: 25,
    title: "설립과 초기 1년에 쓸 수 있는 예산은 어느 정도입니까?",
    helper: "법인 설립비가 아니라 인건비와 비자 비용까지 포함한 총액입니다.",
    options: [
      { id: "A", label: "15만 파운드 이상", note: "설립과 비자 1~2건을 함께 설계할 수 있습니다.", points: 25,
        report: "설립과 1년차 운영, 비자 1~2건을 함께 설계할 수 있는 규모입니다." },
      { id: "B", label: "8만~15만 파운드", note: "인력 규모를 먼저 정하면 맞출 수 있습니다.", points: 20,
        report: "설립과 최소 인력 운영이 가능하지만, 비자 인원 수를 먼저 정해야 합니다." },
      { id: "C", label: "4만~8만 파운드", note: "파견 1명의 연간 비용과 비교가 필요합니다.", points: 12,
        report: "이 규모에서는 파견 인력 1명의 연간 비용이 예산 전액을 넘을 수 있습니다. 순서 조정이 필요합니다." },
      { id: "D", label: "4만 파운드 미만", note: "상주 인력을 두는 구조는 어렵습니다.", points: 4,
        report: "법인 설립은 가능하지만, 상주 인력을 두는 구조는 지금 예산으로는 어렵습니다." },
    ] },
  { id: "q3", max: 20,
    title: "한국에서 영국으로 보낼 사람이 있습니까?",
    helper: "영국에 상주해서 근무할 인력을 뜻합니다. 출장은 포함하지 않습니다.",
    options: [
      { id: "A", label: "없다. 현지에서 채용하거나 대표가 직접 오간다", note: "비자 절차 없이 시작할 수 있습니다.", points: 20,
        report: "비자 절차 없이 설립부터 진행할 수 있습니다. 다만 채용하는 시점에 라이선스가 필요해집니다." },
      { id: "B", label: "1명이 단기 출장으로 충분하다", note: "상주와 출장을 나눠 설계합니다.", points: 16,
        report: "단기 출장과 상주를 나눠 설계하면 비자 비용을 미룰 수 있습니다." },
      { id: "C", label: "1~2명이 영국에 상주해야 한다", note: "스폰서 라이선스가 함께 필요합니다.", points: 10,
        report: "스폰서 라이선스와 비자 절차가 설립과 동시에 진행되어야 합니다. 순서를 틀리면 일정이 밀립니다." },
      { id: "D", label: "3명 이상 상주가 필요하다", note: "라이선스 종류와 시점이 달라집니다.", points: 4,
        report: "인원이 늘면 라이선스 종류와 시점을 다시 짜야 합니다." },
    ] },
  { id: "q4", max: 15,
    title: "업종과 인증·규제 상황은 어느 쪽입니까?",
    helper: "영국에서 처음 판매·공급하려는 것을 기준으로 고르십시오.",
    options: [
      { id: "A", label: "B2B 서비스·컨설팅·소프트웨어", note: "규제 장벽이 가장 낮습니다.", points: 15,
        report: "규제 진입 장벽이 낮은 편입니다. 계약 구조와 세무가 핵심이 됩니다." },
      { id: "B", label: "일반 소비재·이커머스", note: "VAT 등록 시점을 확인해야 합니다.", points: 11,
        report: "영국 고객에게 직접 판매하면 매출 규모와 무관하게 VAT 등록 의무가 생길 수 있습니다." },
      { id: "C", label: "식품·화장품·의료기기 등 인증이 필요하다", note: "인증 일정이 전체를 지배합니다.", points: 6,
        report: "인증 일정이 설립 일정을 앞서거나 뒤로 밀 수 있습니다. 제품별 확인이 필요합니다." },
      { id: "D", label: "금융·의약품 등 인허가 업종이다", note: "인허가 경로가 설립보다 먼저입니다.", points: 2,
        report: "인허가 없이 영업할 수 없으므로, 설립보다 인허가 경로 확인이 먼저입니다." },
    ] },
  { id: "q5", max: 15,
    title: "영국 거점은 어떤 형태로 생각하고 있습니까?",
    helper: "정하지 못하셨다면 마지막 답을 고르십시오.",
    options: [
      { id: "A", label: "현지법인(Ltd)을 세울 생각이다", note: "채용과 비자에 가장 유리합니다.", points: 15,
        report: "가장 일반적인 선택이고, 채용과 비자에 유리합니다. 다만 공시와 신고 의무가 따릅니다." },
      { id: "B", label: "지점과 현지법인을 비교 중이다", note: "비교 기준은 책임·공시·세무입니다.", points: 10,
        report: "비교 기준은 책임의 범위, 공시 의무, 세무 범위 세 가지입니다." },
      { id: "C", label: "우선 에이전트·유통사와 계약으로 시작하려 한다", note: "법인 없이 검증할 수 있습니다.", points: 7,
        report: "법인 없이 시작할 수 있지만, 파견 명분과 세무 처리를 따로 설계해야 합니다." },
      { id: "D", label: "아직 정하지 못했다", note: "세 가지 기준으로 정할 수 있습니다.", points: 3,
        report: "결정을 미루는 동안 비용이 늘어납니다. 세 가지 기준만 확인하면 정할 수 있습니다." },
    ] },
];

// 플래그 판정 보조 (그대로 사용)
export const isDispatch = (a: CompleteAnswers) => a.q3 === "C" || a.q3 === "D";
export const isTightBudget = (a: CompleteAnswers) => a.q2 === "C" || a.q2 === "D";
const isRegulated = (a: CompleteAnswers) => a.q4 === "C" || a.q4 === "D";
const isDirectSale = (a: CompleteAnswers) => a.q4 === "B" || a.q4 === "C" || a.q4 === "D";
const isCommitted = (a: CompleteAnswers) => a.q1 === "A" || a.q1 === "B";

export const FLAGS: Flag[] = [
  { code: "F1", cap: true, title: "비자 비용과 예산의 불일치",
    body: "파견 1명의 연간 비용은 급여 기준 연 £52,500, 건강보험 부담금 연 £1,035, 스폰서 라이선스 £611부터 시작합니다. 이 세 항목이 예산을 먼저 나눠 갖습니다.",
    action: "인원을 1명으로 줄이거나, 상주 대신 출장 구조로 1차 진입하는 안을 비교하십시오.",
    test: (a) => isDispatch(a) && isTightBudget(a) },
  { code: "F2", cap: true, title: "지점 검토 시 책임과 공시",
    body: "지점은 별도 법인이 아니어서 영국에서 생긴 책임이 한국 본사에 그대로 돌아갑니다. 본사 정관 인증본과 최근 재무제표 사본이 영국에 제출됩니다.",
    action: "책임 범위와 공시 부담을 기준으로 지점과 현지법인을 다시 비교하십시오.",
    test: (a) => a.q5 === "B" && isCommitted(a) },
  { code: "F4", cap: true, title: "2년 한계를 계산에 넣어야 합니다",
    body: "UK Expansion Worker 비자는 최대 2년이고 영주권 경로가 없습니다. 2년 뒤를 지금 설계에 넣지 않으면 인력을 다시 데려와야 합니다.",
    action: "2년 후 Skilled Worker 전환 일정표를 처음부터 함께 작성하십시오.",
    test: (a) => isDispatch(a) && isCommitted(a) },
  { code: "F3", cap: false, title: "법인 없이 영국 고객에게 직접 공급",
    body: "영국에 사업 기반이 없는 사업자가 영국에 용역·물품을 공급하면 매출 규모와 무관하게 VAT 등록 의무가 생길 수 있습니다.",
    action: "공급 구조와 등록 시점을 먼저 확인하십시오.",
    test: (a) => isDirectSale(a) && (a.q5 === "C" || a.q5 === "D") },
  { code: "F5", cap: false, title: "라이선스 관리자를 둘 수 있는지",
    body: "스폰서 라이선스는 영국에 상주하는 직원을 관리자(level 1 user)로 두어야 합니다. 현재 인원으로는 대체 구조가 필요합니다.",
    action: "신청 전에 관리자 지정 방법이나 대체 구조를 확인하십시오.",
    test: (a) => isDispatch(a) },
  { code: "F6", cap: false, title: "인증과 설립 비용이 겹치는 구간",
    body: "인증에 시간과 비용이 먼저 들어가고, 그 기간에도 법인 유지비가 함께 발생합니다.",
    action: "인증과 설립의 순서를 바꾸는 안을 검토하십시오.",
    test: (a) => isRegulated(a) && isTightBudget(a) },
];

// 표시 순서: 상한 사유가 되는 플래그를 먼저 보여준다
export const FLAG_DISPLAY_ORDER: FlagCode[] = ["F1", "F2", "F4", "F3", "F5", "F6"];

// 플래그가 3장에 못 미칠 때 채우는 공통 카드 (중복 금지, 최대 3장까지 채움)
export const COMMON_CARDS: Card[] = [
  { code: "C1", title: "등록사무소와 신원확인",
    body: "영국 내 실제 주소(우편함 불가)가 필요하고, 이사와 실질 지배자(PSC) 전원의 신원확인과 개인코드 발급이 등록 전에 끝나야 합니다.",
    action: "주소 확보와 신원확인을 설립 일정의 첫 칸에 두십시오." },
  { code: "C2", title: "설립 → 라이선스 → 비자 순서",
    body: "법인 설립, 스폰서 라이선스, 비자 신청은 순서가 정해져 있고 각 단계에 처리 기간이 있습니다. 순서를 바꾸면 전체 일정이 밀립니다.",
    action: "세 단계의 처리 기간을 역산해 착수일을 정하십시오." },
  { code: "C3", title: "확정 비용과 견적 비용의 구분",
    body: "정부 수수료는 금액이 확정되어 있고 법률·회계 비용은 사안에 따라 달라집니다. 두 가지를 한 금액으로 보면 예산 판단이 흐려집니다.",
    action: "확정 비용과 견적 비용을 나눠 표로 정리하십시오." },
];

export const GRADES: Record<GradeKey, { name: string; min: number; lead: string; cta: string }> = {
  A: { name: "즉시 실행형", min: 75,
       lead: "지금 구조로 진행할 수 있습니다. 다만 순서를 정해야 비용이 새지 않습니다.",
       cta: "실행 순서 확정" },
  B: { name: "사전 보완형", min: 50,
       lead: "두 가지만 먼저 정리하면 진행할 수 있습니다. 지금 진행하면 그 두 가지가 비용이 됩니다.",
       cta: "보완 항목 확인" },
  C: { name: "구조 재설계형", min: 0,
       lead: "지금 구조로 진행하면 인건비와 비자 비용이 예산을 넘습니다. 설계를 먼저 바꿔야 합니다.",
       cta: "대안 구조 비교" },
};

export const STRUCTURES: Record<StructureKey, { name: string; line: string }> = {
  ltd:    { name: "현지법인(Ltd)", line: "영국법에 따라 설립된 별도 법인" },
  branch: { name: "지점(UK establishment)", line: "해외 회사가 영국에 두는 사업장, 별도 법인 아님" },
  none:   { name: "비법인 초기 테스트", line: "에이전트·유통 계약으로 거점 없이 시작" },
};

// 3안 비교표 (행 순서 고정)
export const STRUCTURE_TABLE: { label: string; ltd: string; branch: string; none: string }[] = [
  { label: "설립·등록", ltd: "Companies House 온라인 £100, 보통 24시간 내", branch: "OS IN01 £124, 사업 개시 후 1개월 내 등록", none: "등록 없음(계약만)" },
  { label: "법적 지위", ltd: "별도 법인, 유한책임", branch: "별도 법인이 아니어서 책임이 본사에 귀속", none: "해당 없음" },
  { label: "공시", ltd: "영국 재무제표·확인신고 제출", branch: "본사 정관 인증본·최근 재무제표 사본 제출", none: "없음" },
  { label: "세무 범위", ltd: "영국 거주 법인으로 전세계 이익 과세, 이전가격 이슈", branch: "영국 내 활동에서 생긴 이익만 과세", none: "원천징수·VAT 등록 이슈 별도" },
  { label: "인력·비자", ltd: "Skilled Worker 스폰서 라이선스", branch: "Expansion Worker 라이선스(영국에서 거래 개시 전까지만)", none: "파견 명분이 약함" },
  { label: "이사·수령인", ltd: "이사 1명 이상(거주 요건 없음), 전원 신원확인", branch: "영국 내 송달 수령인 지정 필요", none: "-" },
  { label: "적합한 상황", ltd: "장기 운영·현지 채용·영국 신뢰가 필요할 때", branch: "본사 통제를 유지하며 빠르게 시험할 때", none: "소규모 시장 테스트" },
];

// 체크리스트: 조건에 맞는 항목만 골라 order 순으로 최대 9개
export const CHECKLIST_RULES: { row: ChecklistRow; when: (a: CompleteAnswers, s: StructureKey) => boolean }[] = [
  { row: { id: "name", order: 1, title: "회사명·상호 사전 확인", done: "Companies House 이름 검색과 상표 검색을 마쳤다" }, when: () => true },
  { row: { id: "office", order: 2, title: "등록사무소 주소 확보", done: "영국 내 실제 주소이고 우편을 받을 수 있으며, 우편함(PO Box)이 아니다" }, when: () => true },
  { row: { id: "identity", order: 3, title: "이사·실질 지배자(PSC) 신원확인", done: "전원이 GOV.UK One Login 또는 인가 대리인(ACSP)을 통해 확인을 마치고 개인코드를 발급받았다" }, when: () => true },
  { row: { id: "sic", order: 4, title: "SIC 코드와 사업 개요", done: "등록할 SIC 코드를 확정하고 사업 설명 2문장을 준비했다" }, when: () => true },
  { row: { id: "branch", order: 5, title: "지점 등록(OS IN01)", done: "영국에서 사업을 시작한 뒤 1개월 안에 등록을 마치고 본사 정관 인증번역본을 첨부했다" }, when: (_a, s) => s === "branch" },
  { row: { id: "licence", order: 6, title: "스폰서 라이선스 신청", done: "신청서를 제출하고 수수료 £611(소규모)을 납부했으며, 파견 인력의 본사 12개월 이상 근무 요건을 확인했다" }, when: (a) => isDispatch(a) },
  { row: { id: "l1user", order: 7, title: "라이선스 관리자(level 1 user) 지정", done: "영국 상주 직원을 관리자로 지정했거나, 지정할 수 없는 경우 대체 구조를 문서화했다" }, when: (a) => isDispatch(a) },
  { row: { id: "route2y", order: 8, title: "2년 후 전환 경로", done: "Skilled Worker 전환 시점과 요건을 표로 정리했다" }, when: (a) => isDispatch(a) },
  { row: { id: "vat", order: 9, title: "VAT 등록 시점 판정", done: "공급 구조를 확인하고 등록이 필요한 시점을 정했다" }, when: (a) => isDirectSale(a) },
  { row: { id: "taxcalendar", order: 10, title: "법인세·회계 일정", done: "최초 재무제표 21개월, 이후 9개월 기한을 캘린더에 등록했다" }, when: (_a, s) => s === "ltd" },
];

export const COSTS: { item: string; amount: string; kind: string }[] = [
  { item: "현지법인 설립", amount: "£100 (온라인, 보통 24시간 내) · £124 (우편 IN01, 8~10일)", kind: "정부 수수료 (확정)" },
  { item: "지점 등록", amount: "£124 (OS IN01, 사업 개시 후 1개월 내)", kind: "정부 수수료 (확정)" },
  { item: "스폰서 라이선스", amount: "£611 (소규모·자선) · £1,682 (중대형), 처리 약 8주", kind: "정부 수수료 (확정)" },
  { item: "건강보험 부담금", amount: "연 £1,035 (성인 1인 기준)", kind: "정부 부담금 (체류 기간 비례)" },
  { item: "파견 인력 급여 기준", amount: "연 £52,500 이상 또는 직군별 기준액 중 높은 쪽", kind: "제도 요건" },
  { item: "비자 신청료", amount: "직군·기간·신청지에 따라 다름", kind: "신청 시점에 확인" },
  { item: "법률·회계 비용", amount: "사안별 견적", kind: "15분 진단 후 범위 제시" },
];
