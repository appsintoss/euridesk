import { SRT_BY_ID, type SrtId, type SrtQuestion } from "./questions";

export type SrtAnswer = boolean | number;
export type SrtAnswers = Partial<Record<SrtId, SrtAnswer>>;

export type SrtResult = {
  status: "resident" | "non-resident";
  phase: string;
  reason: string;
  days: number;
  ties?: string[];
  tiesCount?: number;
  tiesNeeded?: number;
};

export type SrtStep =
  | { kind: "question"; question: SrtQuestion }
  | { kind: "result"; result: SrtResult };

const TIE_LABELS: [SrtId, string][] = [
  ["family-tie", "가족"],
  ["accommodation-tie", "숙소"],
  ["work-tie", "근무"],
  ["90-day-tie", "90일 체류"],
  ["country-tie", "국가"],
];

/** Minimum ties required — GOV.UK RDR3 tables A (previous UK resident) and B (not). */
export function tiesNeeded(days: number, priorResident: boolean): number {
  if (priorResident) {
    if (days <= 45) return 4;
    if (days <= 90) return 3;
    if (days <= 120) return 2;
    return 1;
  }
  if (days <= 90) return 4;
  if (days <= 120) return 3;
  return 2;
}

function tieIds(priorResident: boolean): SrtId[] {
  return priorResident
    ? ["family-tie", "accommodation-tie", "work-tie", "90-day-tie", "country-tie"]
    : ["family-tie", "accommodation-tie", "work-tie", "90-day-tie"];
}

/** How many questions the current branch can have at most. */
export function totalQuestions(answers: SrtAnswers): number {
  const prev3 = answers["resident-prev-3-years"] === true;
  const overseas = answers["overseas-work-days"] === true;
  return 2 + 1 + (overseas ? 1 : 0) + 2 + (prev3 ? 5 : 4);
}

/** Next question or result, following HMRC RDR3: automatic overseas → automatic UK → sufficient ties. */
export function nextStep(a: SrtAnswers): SrtStep {
  const asked = (id: SrtId) => a[id] !== undefined;
  const question = (id: SrtId): SrtStep => ({ kind: "question", question: SRT_BY_ID[id] });
  const result = (r: SrtResult): SrtStep => ({ kind: "result", result: r });

  if (!asked("uk-days-current")) return question("uk-days-current");
  const days = Math.max(0, Number(a["uk-days-current"] ?? 0) || 0);

  // Automatic UK test 1 — 183 days or more.
  if (days >= 183) {
    return result({
      status: "resident",
      phase: "자동 영국 거주 테스트 1",
      reason: `올해 세금 연도에 영국 체류일이 ${days}일(183일 이상)입니다. 자동 영국 거주 테스트 1에 따라 영국 거주자에 해당합니다.`,
      days,
    });
  }

  if (!asked("resident-prev-3-years")) return question("resident-prev-3-years");
  const prev3 = a["resident-prev-3-years"] === true;

  // Automatic overseas tests 1 and 2.
  if (prev3 && days < 16) {
    return result({
      status: "non-resident",
      phase: "자동 해외 거주 테스트 1",
      reason: `최근 3년 중 영국 거주자였고, 올해 영국 체류일이 ${days}일(16일 미만)입니다. 자동 해외 거주 테스트 1에 따라 영국 비거주자에 해당합니다.`,
      days,
    });
  }
  if (!prev3 && days < 46) {
    return result({
      status: "non-resident",
      phase: "자동 해외 거주 테스트 2",
      reason: `최근 3년 중 영국 거주자였던 적이 없고, 올해 영국 체류일이 ${days}일(46일 미만)입니다. 자동 해외 거주 테스트 2에 따라 영국 비거주자에 해당합니다.`,
      days,
    });
  }

  if (!asked("overseas-work-days")) return question("overseas-work-days");
  if (a["overseas-work-days"] === true) {
    if (!asked("uk-work-days")) return question("uk-work-days");
    const ukWorkDays = Math.max(0, Number(a["uk-work-days"] ?? 0) || 0);
    if (days < 91 && ukWorkDays < 31) {
      return result({
        status: "non-resident",
        phase: "자동 해외 거주 테스트 3",
        reason: `영국 외 국가에서 풀타임으로 근무하고, 영국 체류일 ${days}일(91일 미만)·영국 근무일 ${ukWorkDays}일(31일 미만)입니다. 자동 해외 거주 테스트 3에 따라 영국 비거주자에 해당합니다.`,
        days,
      });
    }
  }

  if (!asked("uk-home")) return question("uk-home");
  if (a["uk-home"] === true) {
    return result({
      status: "resident",
      phase: "자동 영국 거주 테스트 2",
      reason: "영국에 일정 기간 거주지(Home)를 두고 세금 연도에 그 집에 30일 이상 머문 경우입니다. 자동 영국 거주 테스트 2에 따라 영국 거주자에 해당합니다.",
      days,
    });
  }

  if (!asked("uk-work-hours")) return question("uk-work-hours");
  if (a["uk-work-hours"] === true) {
    return result({
      status: "resident",
      phase: "자동 영국 거주 테스트 3",
      reason: "영국에서 풀타임으로 근무한 기간이 365일 이상이고 그 기간 근무일의 대부분을 영국에서 일한 경우입니다. 자동 영국 거주 테스트 3에 따라 영국 거주자에 해당합니다.",
      days,
    });
  }

  const ids = tieIds(prev3);
  for (const id of ids) if (!asked(id)) return question(id);

  const present = TIE_LABELS.filter(([id]) => (prev3 || id !== "country-tie") && a[id] === true);
  const tiesCount = present.length;
  const needed = tiesNeeded(days, prev3);
  const met = tiesCount >= needed;
  const list = present.length ? present.map(([, label]) => label).join(", ") : "없음";
  const basis = prev3
    ? "최근 3년 중 영국 거주자였던 경우"
    : "최근 3년 중 영국 거주자였던 적이 없는 경우";

  return result({
    status: met ? "resident" : "non-resident",
    phase: "충분한 유대 관계 테스트",
    reason:
      `영국 체류일 ${days}일, 유대 ${tiesCount}개(${list}). ${basis} 기준으로 유대가 최소 ${needed}개 필요하며 ` +
      (met ? "충족합니다." : "충족하지 못합니다.") +
      " 충분한 유대 관계 테스트에 따라 영국 " + (met ? "거주자" : "비거주자") + "에 해당합니다.",
    days,
    ties: present.map(([, label]) => label),
    tiesCount,
    tiesNeeded: needed,
  });
}

/** Answer a question and return the next step. */
export function answerQuestion(answers: SrtAnswers, id: SrtId, value: SrtAnswer): { answers: SrtAnswers; step: SrtStep } {
  const next = { ...answers, [id]: value };
  return { answers: next, step: nextStep(next) };
}
