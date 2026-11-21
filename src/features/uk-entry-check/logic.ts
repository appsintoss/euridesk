import type { Qid, OptionId, CompleteAnswers, Answers, Flag, GradeKey, StructureKey, Card, ChecklistRow } from "./types";
import { QUESTIONS, FLAGS, FLAG_DISPLAY_ORDER, COMMON_CARDS, GRADES, STRUCTURES, CHECKLIST_RULES, CALENDLY_URL, isDispatch, isTightBudget } from "./data";

export function pointOf(qid: Qid, oid: OptionId): number {
  const q = QUESTIONS.find((x) => x.id === qid);
  if (!q) throw new Error("Unknown question");
  const option = q.options.find((o) => o.id === oid);
  if (!option) throw new Error("Unknown option");
  return option.points;
}

export function scoreAnswers(a: CompleteAnswers): number {
  return QUESTIONS.reduce((sum, q) => sum + pointOf(q.id, a[q.id]), 0);
}

// 5축 신호등: 문항 배점의 80% 이상 양호, 60% 이상 주의, 그 미만 위험
export function signalOf(qid: Qid, oid: OptionId): "good" | "warn" | "risk" {
  const q = QUESTIONS.find((x) => x.id === qid);
  if (!q) throw new Error("Unknown question");
  const r = pointOf(qid, oid) / q.max;
  if (r >= 0.8) return "good";
  if (r >= 0.6) return "warn";
  return "risk";
}

export function activeFlags(a: CompleteAnswers): Flag[] {
  return FLAG_DISPLAY_ORDER
    .flatMap((c) => FLAGS.filter((f) => f.code === c))
    .filter((f) => f.test(a));
}

function baseGrade(score: number): GradeKey {
  if (score >= 75) return "A";
  if (score >= 50) return "B";
  return "C";
}

export type Evaluation = {
  score: number; rawGrade: GradeKey; grade: GradeKey; capped: boolean;
  flags: Flag[]; structure: { key: StructureKey; reason: string };
};

export function evaluate(a: CompleteAnswers): Evaluation {
  const score = scoreAnswers(a);
  const flags = activeFlags(a);
  const capped = flags.some((f) => f.cap);
  const rawGrade = baseGrade(score);
  const grade: GradeKey = capped && rawGrade === "A" ? "B" : rawGrade; // 상한: A는 B까지만
  return { score, rawGrade, grade, capped, flags, structure: recommendStructure(a) };
}

// 법인 형태 추천: 위에서부터 첫 번째로 맞는 규칙 하나만 적용한다 (순서 변경 금지)
export function recommendStructure(a: CompleteAnswers): { key: StructureKey; reason: string } {
  // R1 진출 시점 미정
  if (a.q1 === "D") return { key: "none",
    reason: "진출 시점이 정해지지 않았습니다. 이 단계에서는 법인을 세우면 회계와 확인신고 비용이 먼저 발생합니다. 거점 없이 확인할 항목을 먼저 정리하는 편이 낫습니다." };
  // R2 법인 없이 계약으로 시작하려는 답
  if (a.q5 === "C") return { key: "none",
    reason: "에이전트·유통 계약으로 먼저 검증할 수 있습니다. 다만 파견 명분과 VAT 처리, 계약의 독점 범위를 따로 설계해야 합니다." };
  // R3 시장 조사 단계이면서 형태를 정하지 못한 경우
  if (a.q1 === "C" && a.q5 !== "A") return { key: "none",
    reason: "시장 조사·바이어 발굴 단계에서는 법인 설립 전에 확인해야 할 것이 남아 있습니다. 순서를 바꾸면 비용이 두 배가 됩니다." };
  // R4 계약이 임박해 거점이 필요한 경우
  if (a.q1 === "A") return { key: "ltd",
    reason: "바이어·파트너와의 계약이 임박하고 현지 거점이 필요하면, 채용과 비자, 영국 거래처가 요구하는 신뢰를 함께 확보할 수 있는 현지법인이 기준입니다." };
  // R5 상주 인력이 있고 예산이 감당되는 경우
  if (isDispatch(a) && (a.q2 === "A" || a.q2 === "B")) return { key: "ltd",
    reason: "상주 인력을 감당할 예산이 있으면 스폰서 라이선스와 2년 후 전환 경로를 함께 설계할 수 있는 현지법인이 유리합니다." };
  // R6 예산이 빠듯한 경우
  if (isTightBudget(a)) return { key: "branch",
    reason: "이 예산에서는 인원을 1명으로 줄이고 지점으로 먼저 진입한 뒤 현지법인으로 옮기는 순서가 현실적입니다. 지점은 책임이 본사에 남는다는 점을 함께 확인해야 합니다." };
  // R7 기존 거래 + 지점 비교 중
  if (a.q1 === "B" && a.q5 === "B") return { key: "ltd",
    reason: "기존 거래를 유지하면서 지점을 검토하는 경우, 책임과 공시 부담이 본사로 돌아오는 지점보다 현지법인이 안전한 기본값입니다." };
  // R8 현지법인 의향
  if (a.q5 === "A") return { key: "ltd",
    reason: "현지법인은 채용과 비자에 유리하고, 영국 거래처가 요구하는 신뢰 요건을 가장 빨리 충족합니다. 공시와 신고 의무가 따른다는 점은 전제입니다." };
  // R9 기본
  return { key: "branch",
    reason: "본사 통제를 유지하면서 낮은 초기 비용으로 시험할 수 있는 형태입니다. 책임 범위와 공시 의무를 먼저 확인해야 합니다." };
}

// 리스크 카드: 플래그를 표시 순서대로 최대 4장, 3장에 못 미치면 공통 카드로 채운다
export function buildRiskCards(flags: Flag[]): Card[] {
  const cards: Card[] = flags.slice(0, 4).map((f) => ({ code: f.code, title: f.title, body: f.body, action: f.action }));
  for (const c of COMMON_CARDS) {
    if (cards.length >= 3) break;
    cards.push(c);
  }
  return cards;
}

export function buildChecklist(a: CompleteAnswers, s: StructureKey): ChecklistRow[] {
  return CHECKLIST_RULES.filter((r) => r.when(a, s)).map((r) => r.row)
    .sort((x, y) => x.order - y.order).slice(0, 9);
}

export function isCalendlyReady(): boolean {
  return CALENDLY_URL.startsWith("http") && !CALENDLY_URL.includes("REPLACE-WITH");
}

export function buildCalendlyUrl(e: Evaluation, _a: CompleteAnswers, leadId: string): string {
  const url = new URL(CALENDLY_URL);
  const p = url.searchParams;
  p.set("a1", `진단 결과: ${e.score}점 / ${GRADES[e.grade].name} ${e.grade}`);
  p.set("a2", `추천 형태: ${STRUCTURES[e.structure.key].name} / 핵심 리스크: ${e.flags.map((f) => f.code).join(", ") || "없음"}`);
  // Raw answers must not appear in URLs. Keep the third Calendly field privacy-safe.
  p.set("a3", "답변 코드는 URL로 전달하지 않습니다.");
  p.set("utm_source", readParam("utm_source") || readParam("src") || "entrycheck");
  p.set("utm_medium", readParam("utm_medium") || "diagnostic");
  p.set("utm_campaign", readParam("utm_campaign") || "uk-entry-track1");
  p.set("utm_content", `grade_${e.grade.toLowerCase()}_${e.structure.key}`);
  p.set("utm_term", leadId);
  return url.toString();
}

function readParam(key: string): string {
  if (typeof window === "undefined") return "";
  return new URLSearchParams(window.location.search).get(key) ?? "";
}

// 분석 이벤트: 별도 도구 설치 없이 dataLayer가 있을 때만 쌓는다 (쿠키 없음)
export function track(event: string, payload: Record<string, unknown> = {}) {
  if (typeof window === "undefined") return;
  const w = window as unknown as { dataLayer?: unknown[] };
  if (Array.isArray(w.dataLayer)) w.dataLayer.push({ event, ...payload });
}


export function isComplete(a: Answers): a is CompleteAnswers {
  return QUESTIONS.every(q => q.options.some(o => o.id === a[q.id]));
}
