import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { ToolShell, Disclaimer, Cta, btn, field, label } from "@/components/site";
import { residency } from "@/lib/calc";
import { pageHead } from "@/lib/content";

export const Route = createFileRoute("/tools/residency")({
  head: () => pageHead("영국 세무 거주자 초기 점검 (SRT) | 윤유리", "이번 세무연도 영국 체류일과 과거 거주 이력으로 영국 세무 거주자 가능성을 간이 점검합니다.", "/tools/residency"),
  component: Page,
});

function Page() {
  const [d, setD] = useState("90");
  const [pr, setPr] = useState("n");
  const [r, setR] = useState<{ m: string; c: string } | null>(null);
  const run = () => {
    const { outcome, threshold } = residency(+d || 0, pr === "y");
    setR(
      outcome === "resident" ? { m: "영국 세무 거주자일 가능성이 높습니다", c: "체류일이 183일 이상이면 자동 영국 테스트에 해당합니다." }
      : outcome === "nonresident" ? { m: "영국 비거주자일 가능성이 있습니다", c: `체류일이 자동 해외 테스트 기준(${threshold}일) 미만입니다. 다른 사정이 없는지 확인이 필요합니다.` }
      : { m: "연결고리 테스트가 필요합니다", c: "체류일이 중간 구간이라 가족, 주거, 근무 등 연결고리를 함께 봐야 합니다." },
    );
  };
  return (
    <ToolShell title="영국 세무 거주자 초기 점검" sub="체류일 기준의 간이 점검 · 연결고리 테스트는 포함하지 않음" note="실제 판정은 SRT 전체와 개인 사정에 따라 달라지며, 이 점검은 가능성을 보는 용도입니다.">
      <label className={label} htmlFor="d">이번 세무연도(4/6~4/5)에 영국에서 보낸 일수</label>
      <input id="d" type="number" min={0} max={366} value={d} onChange={(e) => setD(e.target.value)} className={field} />
      <label className={label} htmlFor="pr">최근 3개 세무연도 중 영국 거주자였던 해가 있나요?</label>
      <select id="pr" value={pr} onChange={(e) => setPr(e.target.value)} className={field}><option value="n">없음</option><option value="y">있음</option></select>
      <button className={`${btn} mt-4`} onClick={run}>점검하기</button>
      {r && (
        <div className="mt-6 rounded-lg bg-soft p-5">
          <div className="text-sm text-muted-foreground">점검 결과</div>
          <h3 className="text-lg font-bold">{r.m}</h3>
          <p>{r.c}</p>
          <p className="mt-2 text-sm">관련 칼럼: <Link to="/insights/uk-tax-residency-for-korean-expats" className="underline">영국 주재원 세무 거주자 판단 기준</Link></p>
        </div>
      )}
      {r && <Cta text="183일 기준 외에도 가족·주거·과거 체류 이력에 따라 한영 이중과세 리스크가 발생할 수 있습니다." label="주재원 파견 전 세무 리스크 사전 검토 문의하기 → Brabners Korea Desk" />}
      <Disclaimer />
    </ToolShell>
  );
}
