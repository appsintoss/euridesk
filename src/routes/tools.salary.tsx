import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { ToolShell, Disclaimer, Cta, btn, field, label } from "@/components/site";
import { salary, gbp } from "@/lib/calc";
import { breadcrumbLd, pageHead } from "@/lib/content";

export const Route = createFileRoute("/tools/salary")({
  head: () => pageHead("영국 급여 실수령액 계산기 (2026/27) | 윤유리", "세전 연봉(£)을 넣으면 2026/27 영국 소득세, National Insurance, Personal Allowance를 반영한 실수령액을 추정합니다.", "/tools/salary", [breadcrumbLd([["홈", "/"], ["Tools", "/tools"], ["영국 급여 실수령액 계산기", "/tools/salary"]])]),
  component: Page,
});

function Page() {
  const [g, setG] = useState("60000");
  const [r, setR] = useState<ReturnType<typeof salary> | null>(null);
  // 자바스크립트 없이도 읽히는 정적 예시 — 기본값과 같은 세전 £60,000을 calc 함수로 계산한다.
  const ex = salary(60000);
  return (
    <ToolShell title="영국 급여 실수령액 계산기" sub="2026/27 세무연도 · 잉글랜드·웨일스·북아일랜드 · 연봉 기준" note="연금 공제, 학자금 대출, 세금 코드, 스코틀랜드 세율은 반영하지 않았습니다." related={{ to: "/insights/uk-tax-residency-for-korean-expats/", label: "영국 주재원은 영국에서 세금을 내야 하나요? 세무 거주자 판단 기준" }}>
      <label className={label} htmlFor="g">세전 연봉 (£)</label>
      <input id="g" type="number" min={0} step={1000} value={g} onChange={(e) => setG(e.target.value)} className={field} />
      <button className={`${btn} mt-4`} onClick={() => setR(salary(+g))}>계산하기</button>
      <p className="mt-4 text-sm text-muted-foreground">
        예시: 세전 {gbp(60000)} → 연 실수령액 {gbp(ex.net)} · 월 약 {gbp(ex.monthly)} (소득세 {gbp(ex.tax)}, National Insurance {gbp(ex.ni)})
      </p>
      {r && (
        <div className="mt-6 rounded-lg bg-soft p-5">
          <div className="text-sm text-muted-foreground">연 실수령액(추정)</div>
          <div className="font-serif text-3xl font-bold">{gbp(r.net)}</div>
          <div className="text-sm text-muted-foreground">월 약 {gbp(r.monthly)}</div>
          <table className="mt-3 w-full text-sm"><tbody>
            <tr className="border-t"><td className="py-1.5">소득세</td><td className="text-right">{gbp(r.tax)}</td></tr>
            <tr className="border-t"><td className="py-1.5">National Insurance</td><td className="text-right">{gbp(r.ni)}</td></tr>
            <tr className="border-t"><td className="py-1.5">적용 Personal Allowance</td><td className="text-right">{gbp(r.pa)}</td></tr>
          </tbody></table>
        </div>
      )}
      {r && <Cta text="영국 주재원 급여 패키지 및 PAYE 세무 자문이 필요하신가요?" label="Brabners Korea Desk 상담 문의" />}
      <Disclaimer />
    </ToolShell>
  );
}
