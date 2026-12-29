import { useEffect, useState, type ReactNode } from "react";
import { Crumb, DraftBadge, Disclaimer, Ext, Faqs, Wrap, Cta } from "./site";
import { Link } from "@tanstack/react-router";
import { PUBLISHED, LAWYER, PROFILE_URL, KOREA_DESK, type Column } from "@/lib/content";
import euriPortrait from "@/assets/euri-yoon.webp";

const LINKEDIN = "https://uk.linkedin.com/in/euri-yoon-bba2b740";

function ReadingProgress() {
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);
  return (
    <div className="reading-progress" aria-hidden="true">
      <div style={{ transform: `scaleX(${progress})` }} />
    </div>
  );
}

function Toc() {
  const [items, setItems] = useState<{ id: string; text: string }[]>([]);
  useEffect(() => {
    const headings = Array.from(document.querySelectorAll<HTMLHeadingElement>(".prose-law h2"));
    headings.forEach((h, i) => {
      if (!h.id) h.id = `section-${i + 1}`;
    });
    setItems(headings.map((h) => ({ id: h.id, text: h.textContent ?? "" })));
  }, []);
  if (!items.length) return null;
  const list = (
    <ol>
      {items.map((it) => <li key={it.id}><a href={`#${it.id}`}>{it.text}</a></li>)}
    </ol>
  );
  return (
    <>
      <nav className="toc-desktop" aria-label="목차">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">목차</p>
        {list}
      </nav>
      <details className="toc-mobile">
        <summary>목차 보기</summary>
        {list}
      </details>
    </>
  );
}

export function Article({ c, children, cta }: { c: Column; children: ReactNode; cta: { text: string; label: string } }) {
  return (
    <Wrap narrow>
      <ReadingProgress />
      <article className="py-10">
        <Crumb to="/insights/" label="Insights" current={c.s} />
        <h1 className="mb-4 text-[clamp(26px,5vw,38px)] font-bold">{c.t}</h1>
        <div className="mb-2 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-sm text-muted-foreground">
          <span className="font-medium text-foreground">{LAWYER.nameKo} {LAWYER.titleShort}</span>
          <span aria-hidden="true">·</span>
          <span>게시 <time dateTime="2026-11-16">{PUBLISHED}</time></span>
          <span aria-hidden="true">·</span>
          <span>최종 검토 <time dateTime="2026-11-16">{PUBLISHED}</time></span>
        </div>
        <p className="mb-3 text-sm text-muted-foreground">{c.ap}</p>
        <DraftBadge />
        <div className="my-6 rounded-r-2xl border-l-4 border-primary bg-soft p-5">
          <b className="mb-1 block font-serif">핵심 답변</b>
          <p>{c.ans}</p>
        </div>
        <Toc />
        <div className="prose-law">{children}</div>
        <h2 className="mb-3 mt-10 text-[1.375rem] font-bold">자주 묻는 질문</h2>
        <Faqs items={c.faq} />
        <h2 className="mb-2 mt-10 text-[1.375rem] font-bold">출처</h2>
        <ul className="text-sm text-muted-foreground">
          {c.src.map(([t, u]) => <li key={t}><Ext href={u} className="underline">{t}</Ext></li>)}
        </ul>
        <aside aria-label="작성자 소개" className="mt-10 rounded-2xl border bg-card p-5 md:p-6">
          <div className="flex flex-col gap-4 sm:flex-row">
            <img src={euriPortrait} alt="윤유리 변호사" width={760} height={893} loading="lazy" className="h-20 w-20 shrink-0 rounded-full object-cover object-top" />
            <div>
              <h2 className="mb-1 text-lg font-bold">윤유리 · Brabners {LAWYER.titleKo}</h2>
              <p className="text-sm text-muted-foreground">영국 로펌 Brabners의 세무 파트너(Tax Partner), 코리아데스크(Korea Desk) 헤드로, 한국 기업의 영국 진출, 국제 세무와 주재원, 부동산·상업 세무를 다룹니다. Brabners 공식 프로필에 소개된 업무는 기업·상업 세무, 국경 간 M&A, 부동산 세무 및 국제 이동 근로자 세무입니다. 개별 업무 범위와 수임 여부는 공식 문의를 통해 확인해 주세요.</p>
              <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-sm underline underline-offset-4">
                <Link to="/about/">윤유리 소개</Link>
                <Ext href={PROFILE_URL}>Brabners 공식 프로필 ↗</Ext>
                <Ext href={LINKEDIN}>LinkedIn ↗</Ext>
                <Ext href={KOREA_DESK}>Brabners Korea Desk 공식 문의 ↗</Ext>
              </div>
              <p className="mt-3 text-xs text-muted-foreground">이 글은 일반 정보이며 법률·세무 자문이 아닙니다.</p>
            </div>
          </div>
        </aside>
        <Cta {...cta} />
        <Disclaimer />
      </article>
    </Wrap>
  );
}

export const T = ({ children }: { children: ReactNode }) => <div className="mb-4 overflow-x-auto"><table>{children}</table></div>;
