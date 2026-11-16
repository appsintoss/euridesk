import { createFileRoute, Link } from "@tanstack/react-router";
import { Wrap, Section, cardLink, Ext } from "@/components/site";
import { COLUMNS, BRABNERS_POSTS, B, PUBLISHED, pageHead } from "@/lib/content";

export const Route = createFileRoute("/insights/")({
  head: () => pageHead("Insights | 윤유리 영국 세무·법률 칼럼", "영국 주재원 세무 거주자, 상업용 부동산 SDLT 등 한국어 칼럼과 Brabners 게시 글, 미디어 소개.", "/insights"),
  component: Insights,
});

function Insights() {
  return (
    <Wrap>
      <Section title="Insights" lead="영국 세무·법률 칼럼과 미디어 소개입니다.">
        <div className="grid gap-3.5 md:grid-cols-2">
          {[COLUMNS.residency, COLUMNS.sdlt].map((c) => (
            <Link key={c.to} to={c.to} className={cardLink}><div className="mb-1 text-xs text-muted-foreground">{c.s} · {PUBLISHED}</div><h3 className="mb-1 text-lg font-semibold">{c.t}</h3><p className="text-sm text-muted-foreground">{c.ans.slice(0, 90)}…</p></Link>
          ))}
        </div>
      </Section>
      <Section title="Brabners 게시 글">
        <div className="grid gap-3.5 md:grid-cols-2">
          {BRABNERS_POSTS.map(([t, d, u]) => <Ext key={u} href={B + u} className={cardLink}><div className="mb-1 text-xs text-muted-foreground">Brabners · {d}</div><h3 className="text-base font-semibold">{t}</h3></Ext>)}
        </div>
      </Section>
      <Section title="미디어">
        <ul className="list-disc space-y-1 pl-5">
          <li><Ext href="https://v.daum.net/v/20260325005926226" className="underline">MBN: 윤유리 변호사 『어번던스 코드』 출간 (2026.3.25)</Ext></li>
          <li><Ext href="https://healing-news.com/ko-kr/articles/4800" className="underline">힐링뉴스: 윤유리 작가 북콘서트 (2026.1.18)</Ext></li>
        </ul>
      </Section>
    </Wrap>
  );
}
