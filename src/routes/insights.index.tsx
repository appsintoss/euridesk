import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Wrap, Section, cardLink, Ext } from "@/components/site";
import { COLUMNS, BRABNERS_POSTS, B, PUBLISHED, pageHead } from "@/lib/content";
import colResidency from "@/assets/col-residency.webp";
import colSdlt from "@/assets/col-sdlt.webp";

export const Route = createFileRoute("/insights/")({
  head: () => pageHead("Insights | 윤유리 영국 세무·법률 칼럼", "영국 주재원 세무 거주자, 상업용 부동산 SDLT 등 한국어 칼럼과 Brabners 게시 글, 미디어 소개.", "/insights"),
  component: Insights,
});

function Insights() {
  return (
    <Wrap>
      <header className="pb-2 pt-10 md:pt-14">
        <p className="eyebrow mb-2">Insights</p>
        <h1 className="text-3xl font-bold md:text-4xl">Insights · 영국 세무·법률 칼럼</h1>
        <p className="mt-3 max-w-2xl text-muted-foreground">한국 기업과 주재원이 실제로 묻는 영국 세무·법률 질문에 답합니다. 각 글은 2026/27 세무연도 기준입니다.</p>
      </header>
      <Section eyebrow="Korean Columns" title="한국어 칼럼">
        <div className="grid gap-4 md:grid-cols-2">
          {[COLUMNS.residency, COLUMNS.sdlt].map((c) => (
            <Link key={c.to} to={c.to} className={`${cardLink} overflow-hidden p-0`}>
              <div className="aspect-[16/9] overflow-hidden bg-soft">
                <img src={c.tone === "gold" ? colSdlt : colResidency} alt="" className="h-full w-full object-cover" width={1200} height={675} loading="lazy" decoding="async" />
              </div>
              <div className="flex flex-1 flex-col p-5">
                <div className="mb-2 flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                  <span className={`chip chip-${c.tone}`}>{c.chip}</span>
                  <time dateTime="2026-11-16">{PUBLISHED}</time>
                </div>
                <h2 className="mb-1 text-lg font-semibold">{c.t}</h2>
                <p className="text-sm text-muted-foreground">{c.summary}</p>
                <span className="more mt-4">읽어보기 <ArrowRight size={15} className="arrow" aria-hidden="true" /></span>
              </div>
            </Link>
          ))}
        </div>
      </Section>
      <Section eyebrow="Brabners Insights" title="Brabners 게시 글">
        <div className="grid gap-4 md:grid-cols-2">
          {BRABNERS_POSTS.map(([t, d, u]) => (
            <Ext key={u} href={B + u} className={cardLink}>
              <div className="mb-2 flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                <span className="chip chip-soft">Brabners</span>
                <time>{d}</time>
              </div>
              <h3 className="text-base font-semibold">{t}</h3>
              <span className="more mt-3">Brabners 원문 <ArrowUpRight size={15} className="arrow" aria-hidden="true" /></span>
            </Ext>
          ))}
        </div>
      </Section>
    </Wrap>
  );
}
