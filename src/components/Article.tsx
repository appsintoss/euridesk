import type { ReactNode } from "react";
import { Crumb, DraftBadge, Disclaimer, Ext, Faqs, Wrap, Cta } from "./site";
import { Link } from "@tanstack/react-router";
import { PUBLISHED, PROFILE_URL, KOREA_DESK, type Column } from "@/lib/content";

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
        <aside aria-label="작성자 소개" className="mt-8 border-y py-6">
          <h2 className="mb-2 text-lg font-bold">작성자 · 윤유리 변호사</h2>
          <p className="text-sm text-muted-foreground">Brabners 소속 Solicitor. 공식 프로필에 소개된 업무는 기업·상업 세무, 국경 간 M&A, 부동산 세무 및 국제 이동 근로자 세무입니다. 개별 업무 범위와 수임 여부는 공식 문의를 통해 확인해 주세요.</p>
          <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-sm underline underline-offset-4">
            <Link to="/about">윤유리 소개</Link>
            <Ext href={PROFILE_URL}>Brabners 공식 프로필 ↗</Ext>
            <Ext href={KOREA_DESK}>Brabners Korea Desk 공식 문의 ↗</Ext>
          </div>
        </aside>
        <Cta {...cta} />
        <Disclaimer />
      </article>
    </Wrap>
  );
}

export const T = ({ children }: { children: ReactNode }) => <div className="mb-4 overflow-x-auto"><table>{children}</table></div>;
