import type { ReactNode } from "react";
import { Crumb, DraftBadge, Disclaimer, Ext, Faqs, Wrap, Cta } from "./site";
import { PUBLISHED, type Column } from "@/lib/content";

export function Article({ c, children, cta }: { c: Column; children: ReactNode; cta: { text: string; label: string } }) {
  return (
    <Wrap narrow>
      <article className="py-10">
        <Crumb to="/insights" label="Insights" current={c.s} />
        <h1 className="mb-4 text-[clamp(26px,5vw,38px)] font-bold">{c.t}</h1>
        <div className="mb-3 text-sm text-muted-foreground">
          작성 윤유리 Solicitor, Brabners · 게시 <time dateTime="2026-11-16">{PUBLISHED}</time> · 업데이트 <time dateTime="2026-11-16">{PUBLISHED}</time>
          <br />{c.ap}
        </div>
        <DraftBadge />
        <div className="my-6 rounded-r-lg border-l-4 border-primary bg-soft p-5">
          <b className="mb-1 block font-serif">핵심 답변</b>
          <p>{c.ans}</p>
        </div>
        <div className="prose-law">{children}</div>
        <h2 className="mb-3 mt-10 text-[1.375rem] font-bold">자주 묻는 질문</h2>
        <Faqs items={c.faq} />
        <h2 className="mb-2 mt-10 text-[1.375rem] font-bold">출처</h2>
        <ul className="text-sm text-muted-foreground">
          {c.src.map(([t, u]) => <li key={t}><Ext href={u} className="underline">{t}</Ext></li>)}
        </ul>
        <Cta {...cta} />
        <Disclaimer />
      </article>
    </Wrap>
  );
}

export const T = ({ children }: { children: ReactNode }) => <div className="mb-4 overflow-x-auto"><table>{children}</table></div>;
