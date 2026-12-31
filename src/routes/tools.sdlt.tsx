import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { ToolShell, Disclaimer, Cta, btn, field, label } from "@/components/site";
import { sdltNonResidential, gbp } from "@/lib/calc";
import { breadcrumbLd, pageHead } from "@/lib/content";

export const Route = createFileRoute("/tools/sdlt")({
  head: () => pageHead("상업용 부동산 SDLT 계산기 | 잉글랜드·북아일랜드", "영국 비주거용·혼합용 부동산 매매가(£)로 SDLT 세액과 실효세율을 추정합니다. 0% / 2% / 5% 구간 세율 적용.", "/tools/sdlt", [breadcrumbLd([["홈", "/"], ["Tools", "/tools"], ["상업용 부동산 SDLT 계산기", "/tools/sdlt"]])]),
  component: Page,
});

function Page() {
  const [p, setP] = useState("1000000");
  const [r, setR] = useState<ReturnType<typeof sdltNonResidential> | null>(null);
  // 자바스크립트 없이도 읽히는 정적 예시 — 기본값과 같은 £1,000,000을 calc 함수로 계산한다.
  const ex = sdltNonResidential(1000000);
  return (
    <ToolShell title="상업용 부동산 SDLT 계산기" sub="잉글랜드·북아일랜드 · 비주거용 매매 · 일반 구간 세율" note="임대차, 주택 포함 거래, 감면은 반영하지 않았습니다." related={{ to: "/insights/uk-commercial-property-sdlt/", label: "영국 상업용 부동산을 사면 SDLT는 얼마인가요? 세율과 계산 예시" }}>
      <label className={label} htmlFor="p">매매가 (£)</label>
      <input id="p" type="number" min={0} step={10000} value={p} onChange={(e) => setP(e.target.value)} className={field} />
      <button className={`${btn} mt-4`} onClick={() => setR(sdltNonResidential(+p))}>계산하기</button>
      <p className="mt-4 text-sm text-muted-foreground">
        예시: 매매가 {gbp(1000000)} → SDLT {gbp(ex.tax)} · 실효세율 {ex.effective.toFixed(2)}%
      </p>
      {r && (
        <div className="mt-6 rounded-lg bg-soft p-5">
          <div className="text-sm text-muted-foreground">SDLT 추정액</div>
          <div className="font-serif text-3xl font-bold">{gbp(r.tax)}</div>
          <div className="text-sm text-muted-foreground">실효세율 {r.effective.toFixed(2)}% · 완료일로부터 14일 내 신고·납부</div>
          <p className="mt-2 text-sm">관련 칼럼: <Link to="/insights/uk-commercial-property-sdlt/" className="underline">영국 상업용 부동산 SDLT 세율과 계산 예시</Link></p>
        </div>
      )}
      {r && <Cta text="상업용 매매는 법인 매입 구조, VAT 부과 여부, 부속 주거 여부에 따라 세액이 크게 달라집니다." label="영국 부동산 매입 법률·세무 실사 문의하기 → Brabners Korea Desk" />}
      <Disclaimer />
    </ToolShell>
  );
}
