import { describe, expect, it } from "vitest";
import { activeFlags, buildCalendlyUrl, buildChecklist, buildRiskCards, evaluate, isCalendlyReady, isComplete, recommendStructure, signalOf } from "./logic";
import { COSTS, FLAGS, QUESTIONS, STRUCTURE_TABLE } from "./data";
import type { CompleteAnswers, FlagCode, GradeKey, OptionId, StructureKey } from "./types";

const cases: { id: string; answers: CompleteAnswers; score: number; grade: GradeKey; flags: FlagCode[]; structure: StructureKey }[] = [
  { id: "T1", answers: { q1: "B", q2: "B", q3: "C", q4: "A", q5: "B" }, score: 75, grade: "B", flags: ["F2", "F4", "F5"], structure: "ltd" },
  { id: "T2", answers: { q1: "A", q2: "A", q3: "A", q4: "A", q5: "A" }, score: 100, grade: "A", flags: [], structure: "ltd" },
  { id: "T3", answers: { q1: "D", q2: "D", q3: "D", q4: "D", q5: "D" }, score: 18, grade: "C", flags: ["F1", "F3", "F5", "F6"], structure: "none" },
  { id: "T4", answers: { q1: "C", q2: "A", q3: "A", q4: "B", q5: "C" }, score: 75, grade: "A", flags: ["F3"], structure: "none" },
  { id: "T5", answers: { q1: "B", q2: "C", q3: "B", q4: "C", q5: "B" }, score: 64, grade: "B", flags: ["F2", "F6"], structure: "branch" },
];
const allA: CompleteAnswers = { q1: "A", q2: "A", q3: "A", q4: "A", q5: "A" };

describe("UK entry diagnostic acceptance", () => {
  for (const c of cases) it(c.id, () => {
    const e = evaluate(c.answers);
    expect(e.score).toBe(c.score);
    expect(e.grade).toBe(c.grade);
    expect(e.flags.map(f => f.code)).toEqual(c.flags);
    expect(e.structure.key).toBe(c.structure);
    if (c.id === "T1") { expect(e.rawGrade).toBe("A"); expect(e.capped).toBe(true); }
    if (c.id === "T2") expect(buildRiskCards(e.flags).map(c => c.code)).toEqual(["C1", "C2", "C3"]);
  });
});

describe("diagnostic rules", () => {
  it("requires all five valid answers", () => {
    expect(isComplete({ q1: "A", q2: "A", q3: "A", q4: "A" })).toBe(false);
    expect(isComplete(allA)).toBe(true);
  });
  it("caps A at B without reducing the score", () => {
    const e = evaluate({ ...allA, q3: "C" });
    expect(e.score).toBe(90); expect(e.rawGrade).toBe("A"); expect(e.grade).toBe("B");
  });
  it("uses 80% and 60% per-question signal boundaries", () => {
    expect(signalOf("q1", "B")).toBe("good");
    expect(signalOf("q4", "B")).toBe("warn");
    expect(signalOf("q4", "C")).toBe("risk");
  });
  it("limits risks to four in cap-first order", () => {
    expect(buildRiskCards(FLAGS).map(c => c.code)).toEqual(["F1", "F2", "F4", "F3"]);
    expect(buildRiskCards([])).toHaveLength(3);
  });
  it("selects conditional checklist items in order with a nine-item maximum", () => {
    const rows = buildChecklist({ ...allA, q3: "C", q4: "B" }, "ltd");
    expect(rows).toHaveLength(9);
    expect(rows.map(r => r.id)).toEqual(["name", "office", "identity", "sic", "licence", "l1user", "route2y", "vat", "taxcalendar"]);
    expect(buildChecklist(allA, "branch").map(r => r.id)).toEqual(["name", "office", "identity", "sic", "branch"]);
  });
  it("applies R1 before every other recommendation", () => {
    expect(recommendStructure({ ...allA, q1: "D" }).key).toBe("none");
  });
  it("applies non-incorporated contract choice before imminent-contract rule", () => {
    expect(recommendStructure({ ...allA, q5: "C" }).key).toBe("none");
  });
  it("keeps the supplied government costs and periods", () => {
    expect(COSTS[0]?.amount).toBe("£100 (온라인, 보통 24시간 내) · £124 (우편 IN01, 8~10일)");
    expect(COSTS[2]?.amount).toBe("£611 (소규모·자선) · £1,682 (중대형), 처리 약 8주");
    expect(COSTS[3]?.amount).toBe("연 £1,035 (성인 1인 기준)");
    expect(COSTS[4]?.amount).toBe("연 £52,500 이상 또는 직군별 기준액 중 높은 쪽");
    expect(STRUCTURE_TABLE[0]?.branch).toBe("OS IN01 £124, 사업 개시 후 1개월 내 등록");
  });
  it("marks the supplied placeholder Calendly address as not ready", () => {
    expect(isCalendlyReady()).toBe(false);
  });
  it("prefills three fields and campaign summaries without raw answer codes", () => {
    const e = evaluate(allA);
    const url = new URL(buildCalendlyUrl(e, allA, "anonymous-id"));
    expect(url.searchParams.get("a1")).toBe("진단 결과: 100점 / 즉시 실행형 A");
    expect(url.searchParams.get("a2")).toBe("추천 형태: 현지법인(Ltd) / 핵심 리스크: 없음");
    expect(url.searchParams.get("a3")).not.toContain("Q1 A");
    expect(url.searchParams.get("utm_content")).toBe("grade_a_ltd");
    expect(url.searchParams.get("utm_term")).toBe("anonymous-id");
    expect(url.searchParams.get("utm_source")).toBe("entrycheck");
  });
  it("keeps card bounds, score bounds and flag order for all 1024 combinations", () => {
    const ids: OptionId[] = ["A", "B", "C", "D"];
    for (const q1 of ids) for (const q2 of ids) for (const q3 of ids) for (const q4 of ids) for (const q5 of ids) {
      const answers = { q1, q2, q3, q4, q5 };
      const e = evaluate(answers);
      expect(e.score).toBeGreaterThanOrEqual(18);
      expect(e.score).toBeLessThanOrEqual(100);
      expect(buildRiskCards(activeFlags(answers)).length).toBeGreaterThanOrEqual(3);
      expect(buildRiskCards(e.flags).length).toBeLessThanOrEqual(4);
      expect(QUESTIONS.map(q => q.options.length)).toEqual([4, 4, 4, 4, 4]);
    }
  });
});