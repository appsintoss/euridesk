import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowLeft, ChevronDown, RotateCcw } from "lucide-react";
import { Wrap, Ext, Crumb, Disclaimer, btn } from "@/components/site";
import { KOREA_DESK, breadcrumbLd, pageHead } from "@/lib/content";
import { PHASE_LABEL, type SrtId, type SrtQuestion } from "@/features/srt/questions";
import { answerQuestion, nextStep, totalQuestions, type SrtAnswers } from "@/features/srt/logic";

export const Route = createFileRoute("/tools/residency")({
  head: () => pageHead("영국 세무 거주자 자가진단 (SRT) | 윤유리", "HMRC RDR3의 자동 해외 거주·자동 영국 거주·충분한 유대 관계 테스트를 질문으로 간이 점검합니다. 일반 정보이며 법률·세무 자문이 아닙니다.", "/tools/residency", [breadcrumbLd([["홈", "/"], ["Tools", "/tools"], ["영국 세무 거주자 자가진단 (SRT)", "/tools/residency"]])]),
  component: Page,
});

function NumberQuestion({ q, initial, onNext }: { q: SrtQuestion; initial?: number | undefined; onNext: (n: number) => void }) {
  const [value, setValue] = useState(initial != null ? String(initial) : "");
  const min = q.min ?? 0;
  const max = q.max ?? 366;
  const n = value === "" ? NaN : Math.min(max, Math.max(min, Number(value)));
  const set = (v: number) => setValue(String(Math.min(max, Math.max(min, v))));

  return (
    <div className="mt-6">
      <div className="flex items-center justify-center gap-3">
        <button type="button" aria-label="1일 줄이기" onClick={() => set((Number.isFinite(n) ? n : min) - 1)} className="h-12 w-12 rounded-xl border bg-card text-xl font-semibold hover:bg-soft">−</button>
        <div className="flex items-baseline gap-1.5">
          <input
            id={q.id}
            type="number"
            inputMode="numeric"
            min={min}
            max={max}
            value={value}
            placeholder="0"
            onChange={(e) => setValue(e.target.value)}
            className="w-28 rounded-xl border bg-background px-3 py-2.5 text-center text-2xl font-bold"
          />
          <span className="text-muted-foreground">{q.unit ?? "일"}</span>
        </div>
        <button type="button" aria-label="1일 늘리기" onClick={() => set((Number.isFinite(n) ? n : min) + 1)} className="h-12 w-12 rounded-xl border bg-card text-xl font-semibold hover:bg-soft">+</button>
      </div>
      {q.quick && (
        <div className="mt-4 flex flex-wrap justify-center gap-2">
          {q.quick.map((v) => (
            <button key={v} type="button" onClick={() => setValue(String(v))} className={`rounded-full border px-3 py-1.5 text-sm ${n === v ? "border-primary bg-primary text-primary-foreground" : "bg-card hover:bg-soft"}`}>
              {v}일
            </button>
          ))}
        </div>
      )}
      <button type="button" disabled={!Number.isFinite(n)} onClick={() => onNext(n)} className={`${btn} mt-5 w-full justify-center py-3 disabled:opacity-40`}>다음</button>
    </div>
  );
}

function Page() {
  const [answers, setAnswers] = useState<SrtAnswers>({});
  const [order, setOrder] = useState<SrtId[]>([]);
  const [view, setView] = useState<"welcome" | "test">("welcome");

  const step = nextStep(answers);
  const current = view === "test" && step.kind === "question" ? step.question : null;
  const result = view === "test" && step.kind === "result" ? step.result : null;
  const total = totalQuestions(answers);
  const answered = order.length;
  const pct = current ? Math.min(96, Math.round((answered / Math.max(total, answered + 1)) * 100)) : 100;

  function start() {
    setAnswers({});
    setOrder([]);
    setView("test");
  }

  function onAnswer(value: boolean | number) {
    if (!current) return;
    const out = answerQuestion(answers, current.id, value);
    setAnswers(out.answers);
    setOrder([...order, current.id]);
  }

  function back() {
    if (!order.length) {
      setView("welcome");
      return;
    }
    const last = order[order.length - 1]!;
    const rest = { ...answers };
    delete rest[last];
    setAnswers(rest);
    setOrder(order.slice(0, -1));
  }

  return (
    <Wrap narrow>
      <div className="py-10">
        <Crumb to="/tools/" label="Tools" current="세무 거주자 자가진단" />
        <h1 className="mb-2 text-3xl font-bold">영국 세무 거주자 자가진단</h1>
        <p className="mb-3 text-muted-foreground">HMRC RDR3의 3단계 테스트(자동 해외 거주 · 자동 영국 거주 · 충분한 유대 관계)를 질문으로 간이 점검합니다.</p>
        <p className="mb-6 inline-flex items-center gap-1.5 rounded-full bg-soft px-3 py-1 text-xs font-medium text-muted-foreground">입력한 답변은 저장되지 않습니다 · 이 화면에서만 사용</p>

        {view === "welcome" && (
          <div className="card p-6">
            <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">HMRC RDR3 기반 · 약 3분</p>
            <h2 className="mt-2 text-2xl font-bold">거주자 여부, 스스로 점검해 보세요</h2>
            <p className="mt-2 text-[15px] text-muted-foreground">몇 가지 질문에 답하면 체류일과 영국과의 유대를 기준으로 영국 세무상 거주자 가능성을 안내합니다.</p>
            <ul className="mt-4 space-y-1.5 text-sm text-muted-foreground">
              <li>· 자동 해외 거주 테스트 — 체류일과 해외 풀타임 근무</li>
              <li>· 자동 영국 거주 테스트 — 183일, 거주지(Home), 영국 풀타임 근무</li>
              <li>· 충분한 유대 관계 테스트 — 가족·숙소·근무·90일·국가 유대</li>
            </ul>
            <button type="button" onClick={start} className={`${btn} mt-6 w-full justify-center py-3`}>진단 시작하기</button>
            <p className="mt-3 text-xs text-muted-foreground">본 도구는 HMRC RDR3를 단순화한 간이 점검으로, 법률·세무 자문이 아닙니다.</p>
          </div>
        )}

        {current && (
          <div className="card overflow-hidden p-0">
            <div className="border-b p-5 sm:p-6">
              <div className="mb-3 flex items-center justify-between gap-3">
                <button type="button" onClick={back} className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground hover:text-foreground">
                  <ArrowLeft size={16} aria-hidden="true" /> 이전
                </button>
                <span className="text-xs font-semibold text-muted-foreground">{PHASE_LABEL[current.phase]}</span>
              </div>
              <div className="h-1.5 overflow-hidden rounded-full bg-soft" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100}>
                <div className="h-full rounded-full bg-primary transition-all duration-300" style={{ width: `${pct}%` }} />
              </div>
            </div>
            <div className="p-5 sm:p-6">
              <span className="inline-block rounded-full bg-soft px-2.5 py-1 text-xs font-semibold">질문 {answered + 1}</span>
              <h2 className="mt-3 text-xl font-bold leading-snug sm:text-2xl">{current.title}</h2>
              {current.description && <p className="mt-2 text-[15px] text-muted-foreground">{current.description}</p>}
              <details className="group mt-4">
                <summary className="flex cursor-pointer list-none items-center gap-1.5 text-sm font-medium text-muted-foreground hover:text-foreground">
                  상세 가이드 보기 <ChevronDown size={15} className="transition-transform group-open:rotate-180" aria-hidden="true" />
                </summary>
                <p className="mt-2 rounded-lg bg-soft p-4 text-sm leading-relaxed text-muted-foreground">{current.guide}</p>
              </details>

              {current.type === "yesno" ? (
                <div className="mt-6 grid gap-2.5 sm:grid-cols-2">
                  <button type="button" onClick={() => onAnswer(true)} className="rounded-xl border-2 px-4 py-3.5 text-base font-semibold hover:border-primary hover:bg-soft">네</button>
                  <button type="button" onClick={() => onAnswer(false)} className="rounded-xl border-2 px-4 py-3.5 text-base font-semibold hover:border-primary hover:bg-soft">아니오</button>
                </div>
              ) : (
                <NumberQuestion key={current.id} q={current} initial={typeof answers[current.id] === "number" ? (answers[current.id] as number) : undefined} onNext={(n) => onAnswer(n)} />
              )}
            </div>
          </div>
        )}

        {result && (
          <div className="card p-6">
            <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">간이 진단 결과 · {result.phase}</p>
            <h2 className="mt-2 text-2xl font-bold leading-snug">
              {result.status === "resident" ? "영국 세무 거주자에 해당할 가능성이 높습니다" : "영국 세무 비거주자에 해당할 가능성이 높습니다"}
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">{result.reason}</p>
            {typeof result.tiesNeeded === "number" && (
              <div className="mt-4 rounded-lg bg-soft p-4 text-sm">
                <span className="font-semibold">충분한 유대 관계 테스트</span> · 체류 {result.days}일 · 유대 {result.tiesCount}개 / 필요 {result.tiesNeeded}개
              </div>
            )}
            <div className="mt-6 flex flex-wrap gap-2">
              <button type="button" onClick={start} className={`${btn} gap-1.5`}>
                <RotateCcw size={15} aria-hidden="true" /> 다시 진단하기
              </button>
              <Ext href={KOREA_DESK} className="inline-flex items-center rounded-md border px-4 py-2.5 text-[15px] font-medium hover:bg-soft">Brabners Korea Desk 문의</Ext>
            </div>
            <p className="mt-4 text-sm text-muted-foreground">
              이 결과는 단순화된 간이 점검입니다. 실제 거주자 판정은 세부 요건과 개인 상황에 따라 달라질 수 있으니, <Link to="/insights/uk-tax-residency-for-korean-expats/" className="underline underline-offset-2">관련 칼럼</Link>과 전문가 상담을 함께 확인해 주세요.
            </p>
          </div>
        )}

        <Disclaimer />
      </div>
    </Wrap>
  );
}
