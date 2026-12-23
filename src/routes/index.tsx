import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Youtube } from "lucide-react";
import { Wrap, Section, grid, cardLink, btn, btnGhost, Ext } from "@/components/site";
import { COLUMNS, TOOLS, KOREA_DESK, B, YOUTUBE, PUBLISHED, ACTIVITY_NOTICE, PRACTICE_AREAS, pageHead } from "@/lib/content";
import euriPortrait from "@/assets/euri-yoon.webp";
import euriSuit from "@/assets/euri-suit.webp";
import euriReading from "@/assets/euri-reading.webp";

export const Route = createFileRoute("/")({
  head: () => pageHead("윤유리 | 영국 변호사 · 한영 국제 법률·세무", "영국 로펌 Brabners의 Solicitor·Tax Partner 윤유리. 한국 기업의 영국 진출, 주재원 세무, 영국 부동산 SDLT, HMRC 대응을 한국어로 안내합니다.", "/"),
  component: Home,
});

function Home() {
  return (
    <>
      <Wrap>
        <div className="grid gap-9 py-14 md:grid-cols-[minmax(0,1.08fr)_minmax(0,.92fr)] md:items-center md:gap-8 md:py-20">
          <div>
            <h1 className="mb-4 text-[clamp(28px,5.5vw,46px)] font-bold">Connecting Korea and the UK.<br />Enabling International Business.</h1>
            <p className="mb-7 max-w-[36em] text-muted-foreground">한국과 영국을 잇는 법률·세무 전문성으로 기업과 개인의 국경 간 비즈니스를 지원하는 영국 변호사 윤유리입니다.</p>
            <div className="flex flex-wrap gap-2">
              <Link to="/insights" className={btn}>전문 칼럼 보기</Link>
              <Link to="/contact" className={btnGhost}>문의하기</Link>
              <Ext href={YOUTUBE} className={`${btnGhost} items-center`}><Youtube size={17} aria-hidden="true" /> 유튜브 채널</Ext>
            </div>
          </div>
          <div className="hero-stack">
            <figure className="hero-photo hero-photo-main">
              <img src={euriSuit} alt="윤유리 변호사" width={1069} height={480} />
            </figure>
            <figure className="hero-photo hero-photo-sub">
              <img src={euriReading} alt="윤유리 변호사" width={623} height={490} loading="lazy" />
            </figure>
          </div>
        </div>
      </Wrap>
      <div className="border-y bg-card">
        <Wrap>
          <div className="flex flex-wrap items-center justify-between gap-x-5 gap-y-2 py-4 text-sm">
            <p>{ACTIVITY_NOTICE}</p>
            <Link to="/speaking" className="shrink-0 font-medium underline underline-offset-4">강연 주제 보기 →</Link>
          </div>
        </Wrap>
      </div>
      <Wrap>
        <Section title="전문 분야">
          <div className={grid}>
            {PRACTICE_AREAS.map((a) => <Link key={a.title} to={a.to} className={cardLink}><h3 className="mb-1 text-lg font-semibold">{a.title}</h3><p className="text-sm text-muted-foreground">{a.summary}</p><p className="mt-3 text-xs text-muted-foreground">[확인 후 기재: 상세 업무 범위]</p></Link>)}
          </div>
        </Section>
        <Section title="최근 칼럼" lead="영국 세무와 법률 이슈를 한국어로 풀어 씁니다.">
          <div className="grid gap-3.5 md:grid-cols-3">
            {[COLUMNS.residency, COLUMNS.sdlt].map((c) => (
              <Link key={c.to} to={c.to} className={cardLink}><div className="mb-1 text-xs text-muted-foreground">{c.s} · {PUBLISHED}</div><h3 className="mb-1 text-base font-semibold">{c.t}</h3><p className="text-sm text-muted-foreground">{c.ans.slice(0, 80)}…</p></Link>
            ))}
            <Ext href={B + "/insights/corporate/cross-border-executive-appointments-key-uk-tax-corporate-considerations"} className={cardLink}><div className="mb-1 text-xs text-muted-foreground">Brabners · 2026.3.16</div><h3 className="mb-1 text-base font-semibold">Cross-Border Executive Appointments</h3><p className="text-sm text-muted-foreground">국제 임원 선임 시 영국 세무·기업법 고려사항</p></Ext>
          </div>
        </Section>
        <Section title="직접 계산해 보세요">
          <div className={grid}>
            {TOOLS.map((t) => <Link key={t.to} to={t.to} className={cardLink}><h3 className="mb-1 text-base font-semibold">{t.t}</h3><p className="text-sm text-muted-foreground">{t.d}</p></Link>)}
          </div>
        </Section>
      </Wrap>
      <Wrap>
        <section className="py-8">
          <div className="kd-panel">
            <svg className="kd-lines" viewBox="0 0 600 420" fill="none" aria-hidden="true">
              <g stroke="currentColor" strokeWidth="1.1">
                <path d="M-40 420 C 140 290 400 260 640 60" />
                <path d="M40 420 C 200 310 450 280 660 90" />
                <path d="M120 440 C 260 350 500 310 700 140" />
              </g>
            </svg>
            <div className="kd-grid">
              <div>
                <p className="kd-eyebrow">Brabners Korea Desk</p>
                <h2 className="kd-title">한국과 영국을 잇는<br />한국어 지원 창구</h2>
                <p className="kd-lead">한국 기업·투자자·개인의 영국 진출과, 영국 기업의 한국 진출을 Brabners의 법률·세무·회계 전문성으로 연결합니다.</p>
                <ul className="kd-points">
                  <li>20년 이상 한국 기업·투자자 자문 경험</li>
                  <li>한국어·영어 구사</li>
                  <li>영국 법률·세무·회계 통합 자문</li>
                </ul>
                <Ext href={KOREA_DESK} className="kd-btn">Korea Desk 공식 페이지 <ArrowRight size={15} aria-hidden="true" /></Ext>
              </div>
              <div className="kd-stage">
                <div className="kd-plate" aria-hidden="true" />
                <figure className="kd-photo">
                  <img src={euriPortrait} alt="윤유리 변호사 — Brabners Korea Desk" width={760} height={893} loading="lazy" />
                </figure>
                <div className="kd-badge">
                  <span className="kd-badge-dot" aria-hidden="true" />
                  <span><strong>Euri Yoon</strong><small>Partner · Korea Desk</small></span>
                </div>
              </div>
            </div>
          </div>
        </section>
      </Wrap>
    </>
  );
}
