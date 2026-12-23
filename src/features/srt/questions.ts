export type SrtPhase = "automatic-overseas" | "automatic-uk" | "sufficient-ties";

export type SrtId =
  | "uk-days-current"
  | "resident-prev-3-years"
  | "overseas-work-days"
  | "uk-work-days"
  | "uk-home"
  | "uk-work-hours"
  | "family-tie"
  | "accommodation-tie"
  | "work-tie"
  | "90-day-tie"
  | "country-tie";

export type SrtQuestion = {
  id: SrtId;
  phase: SrtPhase;
  type: "number" | "yesno";
  title: string;
  description: string;
  guide: string;
  unit?: string;
  min?: number;
  max?: number;
  quick?: number[];
};

export const PHASE_LABEL: Record<SrtPhase, string> = {
  "automatic-overseas": "자동 해외 거주 테스트",
  "automatic-uk": "자동 영국 거주 테스트",
  "sufficient-ties": "충분한 유대 관계 테스트",
};

export const SRT_QUESTIONS: SrtQuestion[] = [
  {
    id: "uk-days-current",
    phase: "automatic-overseas",
    type: "number",
    title: "올해 세금 연도에 영국에서 며칠을 머물렀나요?",
    description: "자정에 영국에 있었던 날을 모두 세주세요. 자정 기준으로 영국에 있었으면 그날은 영국 체류일로 계산됩니다.",
    guide:
      "영국 세금 연도는 매년 4월 6일부터 다음 해 4월 5일까지입니다. 영국을 경유하여 환승한 날도 자정에 영국에 있었다면 체류일에 포함됩니다. 다만, 영국 영공을 통과하는 항공기 내에서 자정을 보낸 경우는 체류일에서 제외됩니다. 정확한 계산을 위해 여권 도장, 항공권, 호텔 영수증 등을 참고하시면 좋습니다.",
    unit: "일",
    min: 0,
    max: 366,
    quick: [0, 16, 30, 46, 91, 120, 183],
  },
  {
    id: "resident-prev-3-years",
    phase: "automatic-overseas",
    type: "yesno",
    title: "최근 3년 중 영국 세금 거주자였던 적이 있나요?",
    description: "최근 3개 세금 연도 중 최소 1년 이상 영국 세금 거주자로 분류된 적이 있는지 확인해주세요.",
    guide:
      "영국 세금 거주자란 HMRC(영국 세무 당국)의 Statutory Residence Test에 따라 해당 연도에 영국 세금 거주자로 판정된 경우를 말합니다. 이전 연도에 영국에서 세금을 납부했더라도, SRT 기준으로 비거주자였다면 '아니오'를 선택해주세요. 확실하지 않은 경우 이전 연도의 Self Assessment 세금 신고서를 확인하거나 세무사에게 문의하세요.",
  },
  {
    id: "overseas-work-days",
    phase: "automatic-overseas",
    type: "yesno",
    title: "영국 외 국가에서 풀타임으로 근무하시나요?",
    description: "풀타임 해외 근무란 세금 연도 동안 주당 평균 35시간 이상 영국 밖에서 근무하는 것을 의미합니다.",
    guide:
      "해외 풀타임 근무 요건을 충족하려면: (1) 세금 연도 동안 주당 평균 35시간 이상 해외에서 근무해야 하고, (2) 영국에서 근무한 날이 31일 미만이어야 하며, (3) 영국 체류일이 91일 미만이어야 합니다. 자영업자도 해당되며, 고용주가 여러 명인 경우 모든 고용의 근무시간을 합산합니다. 휴가, 병가, 연차는 근무일에서 제외됩니다.",
  },
  {
    id: "uk-work-days",
    phase: "automatic-overseas",
    type: "number",
    title: "영국에서 근무한 날은 며칠인가요?",
    description: "해외 풀타임 근무자인 경우에만 해당됩니다. 영국에서 실제로 3시간 이상 근무한 날을 세주세요.",
    guide:
      "영국 근무일은 해당 날에 영국에서 3시간 이상 근무한 경우에만 계산됩니다. 출장으로 영국에 들어와 회의를 한 날, 영국 사무실에서 원격근무한 날 모두 포함됩니다. 단순히 영국을 경유하거나 휴가로 방문한 날은 근무일에서 제외됩니다. 자영업자의 경우 영국에서 고객을 만나거나 영국 내 사업 활동을 한 날이 포함됩니다.",
    unit: "일",
    min: 0,
    max: 366,
    quick: [0, 10, 30, 31, 60, 90],
  },
  {
    id: "uk-home",
    phase: "automatic-uk",
    type: "yesno",
    title: "영국에 거주지(Home)가 있고, 세금 연도에 그 집에 30일 이상 머물렀나요?",
    description:
      "91일 이상 연속으로 영국에 home을 두고, 그 기간 중 최소 30일이 이번 세금 연도에 해당하며, 그 집에서 30일 이상 머문 경우입니다.",
    guide:
      "영국 세법상 Home은 단순한 숙소(Accommodation)와 구별됩니다. Home은 (1) 정기적으로 거주하는 곳, (2) 가구가 갖춰져 있고, (3) 언제든 사용 가능한 곳이어야 합니다. 호텔이나 B&B는 Home으로 인정되지 않습니다. 자동 영국 거주 테스트 2는 91일 연속 home 보유, 그중 30일 이상이 이번 세금 연도에 해당하고 그 집에서 30일 이상 머묾, 해외 home이 있다면 그곳에서 사는 날이 30일 미만인 경우에 해당합니다.",
  },
  {
    id: "uk-work-hours",
    phase: "automatic-uk",
    type: "yesno",
    title: "영국에서 풀타임으로 근무하시나요?",
    description: "365일 기간 동안 주당 평균 35시간 이상 영국에서 근무하고, 그 기간 근무일의 75% 이상을 영국에서 일한 경우입니다.",
    guide:
      "자동 영국 거주 테스트 3 요건: (1) 세금 연도에 걸친 365일 기간 동안 주당 평균 35시간 이상 영국에서 근무, (2) 그 기간에 3시간 이상 근무한 날 중 75% 이상이 영국에서 근무한 날, (3) 그 365일과 세금 연도에 모두 걸치는 영국 근무일이 1일 이상. 파트타임이거나 영국과 해외를 오가며 근무하는 경우 해당하지 않을 수 있습니다.",
  },
  {
    id: "family-tie",
    phase: "sufficient-ties",
    type: "yesno",
    title: "영국에 가족 유대가 있나요?",
    description: "배우자, 시민파트너, 또는 18세 미만의 자녀가 영국에 거주하는 경우 가족 유대가 있습니다.",
    guide:
      "가족 유대는 다음과 같은 경우에 성립합니다: (1) 배우자나 시민파트너가 영국에 거주하는 경우, (2) 18세 미만의 자녀가 영국에 거주하는 경우. 단, 본인과 함께 해외에 거주하는 가족은 영국 가족 유대에서 제외됩니다. 18세 이상의 성인 자녀는 가족 유대에 포함되지 않습니다.",
  },
  {
    id: "accommodation-tie",
    phase: "sufficient-ties",
    type: "yesno",
    title: "영국에 사용 가능한 숙소가 있나요?",
    description: "본인이 사용할 수 있는 거처가 있는 경우를 말합니다. 자가, 임대주택, 친구나 고용주가 제공한 숙소 모두 해당됩니다.",
    guide:
      "숙소 유대는 다음과 같은 경우에 성립합니다: (1) 영국에 본인 명의의 주택이나 임대차 계약이 있는 경우, (2) 고용주가 제공한 영국 내 숙소가 있는 경우, (3) 친구나 가족의 집에 언제든 머물 수 있는 경우. 단, 호텔이나 B&B는 숙소 유대에서 제외됩니다. 해당 세금 연도에 영국 숙소에서 최소 1박 이상 머물지 않았다면 숙소 유대가 없는 것으로 간주됩니다.",
  },
  {
    id: "work-tie",
    phase: "sufficient-ties",
    type: "yesno",
    title: "영국에 근무 유대가 있나요?",
    description: "영국 고용주를 위해 연간 40일 이상 실질적인 근무를 하거나, 영국 내 사업이나 전문직을 영위하는 경우입니다.",
    guide:
      "근무 유대는 다음과 같은 경우에 성립합니다: (1) 영국 고용주를 위해 연간 40일 이상 근무하는 경우, (2) 영국에서 자영업이나 사업을 영위하는 경우. '40일'은 3시간 이상 근무한 날을 기준으로 합니다. 해외 고용주를 위해 원격으로 영국에서 근무하는 날도 포함될 수 있습니다. 단순히 영국 회사의 주주이거나 이사인 것만으로는 근무 유대가 성립하지 않습니다.",
  },
  {
    id: "90-day-tie",
    phase: "sufficient-ties",
    type: "yesno",
    title: "최근 2년 중 어느 해에 영국에서 90일 이상 머물렀나요?",
    description: "최근 2개 세금 연도 각각에 대해 영국 체류일이 90일을 넘었는지 확인해주세요.",
    guide:
      "90일 유대는 최근 2개 세금 연도 중 어느 한 해라도 영국에서 90일 이상 체류한 경우에 성립합니다. 각 연도를 개별적으로 평가하며, 두 해를 합산하지 않습니다. 예를 들어, 작년에 95일, 재작년에 80일을 체류했다면 작년 기준으로 90일 유대가 있습니다.",
  },
  {
    id: "country-tie",
    phase: "sufficient-ties",
    type: "yesno",
    title: "영국과의 유대가 다른 어떤 단일 국가보다 더 강한가요?",
    description: "체류 시간, 주 거주지, 사회적·경제적 연결의 강도를 영국과 다른 국가 간에 비교해주세요.",
    guide:
      "국가 유대는 영국과의 전반적 연결이 다른 어느 단일 국가보다 강한 경우에 성립합니다. 최근 3년 중 영국 거주자였던 적이 있는 경우에만 적용되는 유대입니다. 평가 요소: (1) 체류 시간, (2) 주 거주지, (3) 사회적 연결, (4) 경제적 연결. 여러 국가에 비슷한 수준의 유대가 있다면 영국이 단연 가장 강해야 합니다.",
  },
];

export const SRT_BY_ID: Record<SrtId, SrtQuestion> = Object.fromEntries(
  SRT_QUESTIONS.map((q) => [q.id, q]),
) as Record<SrtId, SrtQuestion>;
