import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { ToolShell, Disclaimer, Cta, Ext, btn } from "@/components/site";
import { ENTRY, KOREA_DESK, breadcrumbLd, pageHead } from "@/lib/content";

export const Route = createFileRoute("/tools/uk-entry-checklist")({
  head: () => pageHead("영국 진출 체크리스트 | 한국 기업 영국 법인 설립 준비", "진출 형태, 법인 설립, 법인세·VAT, 고용, 파견 직원 세무, 이전가격, 조세조약 등 8가지 준비 항목을 점검하세요.", "/tools/uk-entry-checklist", [breadcrumbLd([["홈", "/"], ["Tools", "/tools"], ["영국 진출 체크리스트", "/tools/uk-entry-checklist"]])]),
  component: Page,
});

function Page() {
  const [on, setOn] = useState<number[]>([]);
  const [shown, setShown] = useState(false);
  const todo = ENTRY.filter((_, i) => !on.includes(i));
  return (
    <ToolShell title="영국 진출 체크리스트" sub="준비를 마친 항목에 체크하세요" related={{ to: "/faq/", label: "영국 법률·세무 자주 묻는 질문 8가지" }}>
      <div className="space-y-2">
        {ENTRY.map(([t], i) => (
          <label key={t} className="flex cursor-pointer items-start gap-3 rounded-md border p-3 hover:bg-soft">
            <input type="checkbox" className="mt-1.5 size-4" checked={on.includes(i)} onChange={(e) => setOn(e.target.checked ? [...on, i] : on.filter((x) => x !== i))} />
            <span>{t}</span>
          </label>
        ))}
      </div>
      <button className={`${btn} mt-4`} onClick={() => setShown(true)}>결과 보기</button>
      {shown && (
        <div className="mt-6 rounded-lg bg-soft p-5">
          <div className="text-sm text-muted-foreground">Your Result</div>
          <div className="font-serif text-3xl font-bold">{on.length} / {ENTRY.length}</div>
          <h3 className="mt-4 text-lg font-bold">Key Considerations</h3>
          {todo.length ? (
            <ul className="mt-2 list-disc space-y-2 pl-5">
              {todo.map(([t, d]) => <li key={t}><b>{t.replace(/했다$/, "했는지")}</b><br /><span className="text-sm text-muted-foreground">{d}</span></li>)}
            </ul>
          ) : <p>모든 항목을 준비했습니다.</p>}
          <h3 className="mt-4 text-lg font-bold">Further Information</h3>
          <p className="text-sm"><Link to="/faq/" className="underline">자주 묻는 질문</Link> · <Ext href={KOREA_DESK} className="underline">Korea Desk</Ext></p>
        </div>
      )}
      {shown && <Cta text="체크하지 못한 항목이 있으신가요?" label="Korea Desk 원스톱 사전 상담 받기" />}
      <Disclaimer />
    </ToolShell>
  );
}
