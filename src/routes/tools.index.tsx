import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Building, ClipboardCheck, ListChecks, ShieldCheck, Wallet, type LucideIcon } from "lucide-react";
import { Wrap, Section, Disclaimer, Cta } from "@/components/site";
import { TOOLS, COLUMNS, pageHead } from "@/lib/content";

export const Route = createFileRoute("/tools/")({
  head: () => pageHead("Tools | 영국 세무 계산기·점검 도구 – 윤유리", "영국 급여 실수령액, 상업용 부동산 SDLT, 세무 거주자 초기 점검, 영국 진출 체크리스트를 무료로 이용하세요.", "/tools"),
  component: ToolsPage,
});

const ICONS: Record<(typeof TOOLS)[number]["icon"], LucideIcon> = {
  salary: Wallet,
  sdlt: Building,
  residency: ClipboardCheck,
  checklist: ListChecks,
};

function ToolsPage() {
  return (
    <Wrap>
      <header className="pb-2 pt-10 md:pt-14">
        <p className="eyebrow mb-2">Tools</p>
        <h1 className="text-3xl font-bold md:text-4xl">영국 세무 계산기·점검 도구</h1>
        <p className="mt-3 max-w-2xl text-muted-foreground">영국 세무와 진출 준비를 스스로 점검해 보세요. 모든 계산은 브라우저에서만 실행되며 입력값은 저장되지 않습니다.</p>
        <p className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-soft px-3 py-1 text-xs font-medium text-muted-foreground">
          <ShieldCheck size={14} aria-hidden="true" /> 입력값은 저장되지 않습니다 · 브라우저에서만 계산
        </p>
      </header>
      <Section eyebrow="Calculators & Checks" title="무료 도구 4개">
        <div className="grid gap-4 sm:grid-cols-2">
          {TOOLS.map((t) => {
            const Icon = ICONS[t.icon];
            return (
              <Link key={t.to} to={t.to} className="card card-interactive p-6 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary">
                <div className="mb-3 flex items-center justify-between gap-3">
                  <span className="practice-icon mb-0" aria-hidden="true"><Icon size={22} strokeWidth={1.7} /></span>
                  <span className="chip chip-soft">소요 시간 {t.time}</span>
                </div>
                <h2 className="mb-1 text-lg font-semibold">{t.t}</h2>
                <p className="text-sm text-muted-foreground">{t.d}</p>
                <p className="mt-2 text-sm text-muted-foreground">{t.detail}</p>
                <span className="more mt-4">{t.action} <ArrowRight size={15} className="arrow" aria-hidden="true" /></span>
              </Link>
            );
          })}
        </div>
      </Section>
      <Section eyebrow="Related Reading" title="도구와 함께 보면 좋은 글">
        <div className="grid gap-4 sm:grid-cols-2">
          {[COLUMNS.residency, COLUMNS.sdlt].map((c) => (
            <Link key={c.to} to={c.to} className="card card-interactive p-5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary">
              <div className="mb-2 flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                <span className={`chip chip-${c.tone}`}>{c.chip}</span>
              </div>
              <h3 className="mb-1 text-base font-semibold">{c.t}</h3>
              <p className="text-sm text-muted-foreground">{c.summary}</p>
              <span className="more mt-3">읽어보기 <ArrowRight size={15} className="arrow" aria-hidden="true" /></span>
            </Link>
          ))}
        </div>
        <Cta text="계산 결과를 개별 사안에 어떻게 적용할지 확인이 필요하신가요? Brabners Korea Desk로 문의해 주세요." label="Brabners Korea Desk 상담 문의" />
        <Disclaimer />
      </Section>
    </Wrap>
  );
}
