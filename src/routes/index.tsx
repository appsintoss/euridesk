import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef, useState, type MouseEvent } from "react";
import { ArrowRight, ArrowUp, ArrowUpRight, Building, Building2, ClipboardCheck, Globe2, Home as HomeIcon, Landmark, ListChecks, Users, Wallet, Youtube, type LucideIcon } from "lucide-react";
import { Wrap, Section, Ext, cardLink } from "@/components/site";
import { salary, gbp } from "@/lib/calc";
import { COLUMNS, TOOLS, KOREA_DESK, B, YOUTUBE, PUBLISHED, LAWYER, HERO_LEAD, HERO_TAGLINE_EN, PRACTICE_AREAS, EXTRA_AREAS, EXTRA_AREAS_OTHER, KOREA_DESK_POINTS, TRUST_STATS, TRUST_MEDIA, SPEAKER_ACTIVITY, SPEAKING_TOPICS, AUDIENCES_KO, PROCESS_STEPS, CTA_BAND, KOREA_DESK_LD, pageHead } from "@/lib/content";
import euriPortrait from "@/assets/euri-yoon.webp";
import colResidency from "@/assets/col-residency.webp";
import colSdlt from "@/assets/col-sdlt.webp";

export const Route = createFileRoute("/")({
  head: () => pageHead("윤유리 | 영국 변호사 · 한영 국제 법률·세무", "영국 로펌 Brabners의 세무 파트너(Tax Partner), 코리아데스크 헤드 윤유리. 한국 기업의 영국 진출, 주재원 세무, 영국 부동산 SDLT, HMRC 대응을 한국어로 안내합니다.", "/", [KOREA_DESK_LD]),
  component: Home,
});

const PRACTICE_ICONS: Record<(typeof PRACTICE_AREAS)[number]["icon"], LucideIcon> = {
  building: Building2,
  tax: Landmark,
  property: HomeIcon,
  globe: Globe2,
};

const TOOL_ICONS: Record<(typeof TOOLS)[number]["icon"], LucideIcon> = {
  salary: Wallet,
  sdlt: Building,
  residency: ClipboardCheck,
  checklist: ListChecks,
};

const AUDIENCE_ICONS: Record<(typeof AUDIENCES_KO)[number]["icon"], LucideIcon> = {
  building: Building2,
  people: Users,
  property: HomeIcon,
};

function CountUp({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) {
      el.textContent = String(value);
      return;
    }
    el.textContent = "0";
    let raf = 0;
    const run = () => {
      cancelAnimationFrame(raf);
      el.textContent = "0";
      const start = performance.now();
      const duration = 900;
      const tick = (now: number) => {
        const p = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - p, 3);
        el.textContent = String(Math.round(eased * value));
        if (p < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    };
    // 화면에 들어올 때마다 처음부터 다시 셈 — 한 번 본 뒤 돌아와도 움직이게.
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) run();
        else {
          cancelAnimationFrame(raf);
          el.textContent = "0";
        }
      });
    }, { threshold: 0.4 });
    io.observe(el);
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
  }, [value]);
  return <span className="stat-num"><span ref={ref}>{value}</span><small>{suffix}</small></span>;
}

// 히어로 오른쪽의 섹션 진행 점(데스크톱 전용)이 가리키는 홈 섹션들.
const RAIL_SECTIONS = [
  { id: "about", label: "소개" },
  { id: "who", label: "대상" },
  { id: "practice", label: "전문분야" },
  { id: "process", label: "상담 절차" },
  { id: "insights", label: "칼럼" },
  { id: "tools", label: "도구" },
] as const;

function SectionRail() {
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    const nodes = RAIL_SECTIONS.map((s) => document.getElementById(s.id)).filter((el): el is HTMLElement => el !== null);
    if (!nodes.length) return;
    // 화면 중앙 부근(44%~50% 높이)을 지나는 섹션을 현재 섹션으로 표시한다.
    const visible = new Set<string>();
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) visible.add(entry.target.id);
          else visible.delete(entry.target.id);
        }
        setActive(RAIL_SECTIONS.find((s) => visible.has(s.id))?.id ?? null);
      },
      { rootMargin: "-44% 0px -50% 0px", threshold: 0 },
    );
    nodes.forEach((node) => io.observe(node));
    return () => io.disconnect();
  }, []);

  const jump = (event: MouseEvent<HTMLAnchorElement>, id: string) => {
    event.preventDefault();
    const el = document.getElementById(id);
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
  };

  const toTop = () => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
  };

  return (
    <nav className="sec-rail" aria-label="섹션 바로가기">
      <button type="button" className="sec-rail-item sec-rail-top" onClick={toTop} aria-label="맨 위로">
        <ArrowUp size={13} aria-hidden="true" />
        <span className="sec-rail-label">맨 위로</span>
      </button>
      <ul>
        {RAIL_SECTIONS.map((section) => (
          <li key={section.id}>
            <a
              href={`#${section.id}`}
              className={`sec-rail-item${active === section.id ? " is-active" : ""}`}
              aria-current={active === section.id ? "location" : undefined}
              onClick={(event) => jump(event, section.id)}
            >
              <span className="sec-rail-dot" aria-hidden="true" />
              <span className="sec-rail-label">{section.label}</span>
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

function MiniSalary() {
  const [gross, setGross] = useState(60000);
  const r = salary(gross);
  return (
    <div className="card mb-4 p-5 md:p-6">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between md:gap-8">
        <div className="flex-1">
          <label htmlFor="mini-gross" className="text-sm font-semibold">
            세전 연봉 <span className="ml-1 text-primary">£{gross.toLocaleString("en-GB")}</span>
          </label>
          <input
            id="mini-gross"
            type="range"
            min={20000}
            max={200000}
            step={1000}
            value={gross}
            onChange={(e) => setGross(Number(e.target.value))}
            aria-valuetext={`${gross.toLocaleString("en-GB")}파운드`}
            className="mt-2 w-full accent-[var(--navy-700)]"
          />
          <div className="flex justify-between text-xs text-muted-foreground"><span>£20k</span><span>£200k</span></div>
        </div>
        <div className="md:w-64 md:text-right">
          <p className="text-xs text-muted-foreground">2026/27 연 실수령액(추정)</p>
          <p className="font-serif text-3xl font-bold text-primary">{gbp(r.net)}</p>
          <p className="text-xs text-muted-foreground">월 약 {gbp(r.monthly)} · 소득세+NI {gbp(r.tax + r.ni)}</p>
          <Link to="/tools/salary" className="more mt-2 md:justify-end">자세히 계산하기 <ArrowRight size={15} className="arrow" aria-hidden="true" /></Link>
        </div>
      </div>
    </div>
  );
}

function Home() {
  const featured = COLUMNS.residency;
  const second = COLUMNS.sdlt;
  return (
    <>
      <section id="hero" className="hero-editorial">
        <div className="hero-grid mx-auto w-full max-w-[1120px] px-5">
          <div className="hero-copy">
            <p className="hero-eyebrow">Brabners LLP | Tax Partner | Korea Desk</p>
            <h1 className="hero-title">한국과 영국을 잇는<br />법률·세무 파트너</h1>
            <p className="hero-sub" lang="en">{HERO_TAGLINE_EN}</p>
            <p className="hero-lead">{HERO_LEAD}</p>
          </div>
          <div className="hero-visual">
            <figure className="hero-portrait">
              <div className="hero-frame">
                <img
                  src={euriPortrait}
                  alt="윤유리 변호사 — Brabners 세무 파트너, Korea Desk 헤드"
                  width={760}
                  height={893}
                  fetchPriority="high"
                  decoding="async"
                />
              </div>
            </figure>
          </div>
          <div className="hero-actions">
            <Link to="/contact" className="hero-btn hero-btn-primary">영국 진출 상담 문의 <ArrowRight size={17} aria-hidden="true" /></Link>
            <Link to="/insights" className="hero-link">전문 칼럼 보기 <ArrowRight size={15} aria-hidden="true" /></Link>
            <Ext href={YOUTUBE} className="hero-link"><Youtube size={16} aria-hidden="true" /> 유튜브 채널</Ext>
          </div>
        </div>
      </section>

      <section id="about" className="trust-band" aria-labelledby="trust-title">
        <Wrap>
          <div className="trust-peek">
            <p className="eyebrow">Trust &amp; Experience</p>
            <h2 id="trust-title" className="sr-only">신뢰 요소</h2>
            <div className="trust-stats">
              {TRUST_STATS.map((stat) => (
                <div key={stat.label}>
                  <CountUp value={stat.value} suffix={stat.suffix} />
                  <p className="stat-label">{stat.label}</p>
                  <p className="stat-note">{stat.note}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="trust-inner">
            <div className="trust-media" aria-label="기관·매체">
              <span className="text-xs tracking-[0.22em] text-muted-foreground">기관·매체</span>
              {TRUST_MEDIA.map((m) => <span key={m.name}>{m.name}<small> {m.relation}</small></span>)}
            </div>
            <div className="speaking-box">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">Speaking</p>
                <p className="mt-1 text-[15px] font-medium">{SPEAKER_ACTIVITY}</p>
                <p className="mt-0.5 text-sm text-muted-foreground">{SPEAKING_TOPICS.map((topic) => topic.title).join(" · ")}</p>
              </div>
              <Link to="/speaking" className="inline-flex min-h-11 shrink-0 items-center gap-1 text-[15px] font-semibold text-primary underline underline-offset-4">
                강연 주제 보기 <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </Wrap>
      </section>

      <Wrap>
        <div className="reveal" data-reveal>
          <Section id="who" eyebrow="Who It Helps" title="이런 분께 도움이 됩니다" lead="영국에서 첫 결정을 앞둔 기업과 개인을 돕습니다.">
            <div className="grid gap-4 md:grid-cols-3">
              {AUDIENCES_KO.map((audience) => {
                const Icon = AUDIENCE_ICONS[audience.icon];
                return (
                  <Link key={audience.title} to={audience.to} className={`${cardLink} p-5`}>
                    <span className="practice-icon" aria-hidden="true"><Icon size={22} strokeWidth={1.7} /></span>
                    <h3 className="mb-1.5 text-base font-semibold">{audience.title}</h3>
                    <p className="text-sm text-muted-foreground">{audience.body}</p>
                    <span className="more mt-4">{audience.linkLabel} <ArrowRight size={15} className="arrow" aria-hidden="true" /></span>
                  </Link>
                );
              })}
            </div>
          </Section>
        </div>

        <div className="reveal" data-reveal>
          <Section id="practice" eyebrow="Practice Areas" title="전문 분야" lead="영국 진출부터 세무, 부동산, 기업 인수·구조조정까지. 각 분야의 업무 범위를 정리했습니다.">
            <div className="grid gap-4 sm:grid-cols-2">
              {PRACTICE_AREAS.map((a) => {
                const Icon = PRACTICE_ICONS[a.icon];
                return (
                  <Link key={a.title} to={a.to} className={`${cardLink} practice-tile`}>
                    <span className="practice-icon" aria-hidden="true"><Icon size={22} strokeWidth={1.7} /></span>
                    <h3 className="mb-2 text-lg font-semibold">{a.title}</h3>
                    <p className="text-sm text-muted-foreground">{a.summary}</p>
                    {a.examples && <p className="mt-3 text-sm text-muted-foreground"><span className="font-semibold text-foreground">대표 업무</span> · {a.examples}</p>}
                    <span className="more mt-4">자세히 <ArrowRight size={15} className="arrow" aria-hidden="true" /></span>
                  </Link>
                );
              })}
            </div>
            <div className="mt-6 rounded-2xl border bg-card p-5">
              <p className="text-sm font-semibold">그 밖의 자문 분야</p>
              <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-muted-foreground">
                {EXTRA_AREAS.map((area) => <li key={area}>{area}</li>)}
                <li>{EXTRA_AREAS_OTHER}</li>
              </ul>
            </div>
          </Section>
        </div>

        <div className="reveal" data-reveal>
          <Section id="process" eyebrow="How It Works" title="상담 진행 방식" lead="문의부터 자문 방향 안내까지, 네 단계로 진행합니다.">
            <ol className="process-grid">
              {PROCESS_STEPS.map((step) => (
                <li key={step.num} className="card process-card">
                  <div className="process-num-row">
                    <span className="process-num">{step.num}</span>
                    <span className="process-kicker">{step.kicker}</span>
                  </div>
                  <h3>{step.title}</h3>
                  <p>{step.body}</p>
                  {"cta" in step && (
                    <Link to={step.cta.to} className="process-btn">{step.cta.label} <ArrowRight size={15} aria-hidden="true" /></Link>
                  )}
                </li>
              ))}
            </ol>
          </Section>
        </div>

        <div className="reveal" data-reveal>
          <Section id="insights" eyebrow="Insights" title="최근 칼럼" lead="영국 세무와 법률 이슈를 한국어로 풀어 씁니다.">
            <div className="grid gap-4 md:grid-cols-3">
              <Link to={featured.to} className={cardLink}>
                <div className="mb-3 aspect-[16/9] overflow-hidden rounded-xl bg-soft">
                  <img src={colResidency} alt="" className="h-full w-full object-cover" width={1200} height={675} loading="lazy" decoding="async" />
                </div>
                <div className="mb-2 flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                  <span className={`chip chip-${featured.tone}`}>{featured.chip}</span>
                  <time dateTime="2026-11-16">{PUBLISHED}</time>
                </div>
                <h3 className="mb-1 text-base font-semibold">{featured.t}</h3>
                <p className="text-sm text-muted-foreground">{featured.summary}</p>
                <span className="more mt-3">읽어보기 <ArrowRight size={15} className="arrow" aria-hidden="true" /></span>
              </Link>
              <Link to={second.to} className={cardLink}>
                <div className="mb-3 aspect-[16/9] overflow-hidden rounded-xl bg-soft">
                  <img src={colSdlt} alt="" className="h-full w-full object-cover" width={1200} height={675} loading="lazy" decoding="async" />
                </div>
                <div className="mb-2 flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                  <span className={`chip chip-${second.tone}`}>{second.chip}</span>
                  <time dateTime="2026-11-16">{PUBLISHED}</time>
                </div>
                <h3 className="mb-1 text-base font-semibold">{second.t}</h3>
                <p className="text-sm text-muted-foreground">{second.summary}</p>
                <span className="more mt-3">읽어보기 <ArrowRight size={15} className="arrow" aria-hidden="true" /></span>
              </Link>
              <Ext href={B + "/insights/corporate/cross-border-executive-appointments-key-uk-tax-corporate-considerations"} className={cardLink}>
                <div className="mb-2 flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                  <span className="chip chip-soft">Brabners</span>
                  <time>2026.3.16</time>
                </div>
                <h3 className="mb-1 text-base font-semibold">Cross-Border Executive Appointments</h3>
                <p className="text-sm text-muted-foreground">국제 임원 선임 시 영국 세무·기업법 고려사항</p>
                <span className="more mt-3">Brabners 원문 <ArrowUpRight size={15} className="arrow" aria-hidden="true" /></span>
              </Ext>
            </div>
          </Section>
        </div>

        <div className="reveal" data-reveal>
          <Section id="tools" eyebrow="Tools" title="직접 계산해 보세요" lead="입력값은 브라우저에서만 사용하며 저장되지 않습니다.">
            <MiniSalary />
            <div className="grid gap-4 sm:grid-cols-2">
              {TOOLS.map((t) => {
                const Icon = TOOL_ICONS[t.icon];
                return (
                  <Link key={t.to} to={t.to} className={`${cardLink} p-5`}>
                    <div className="mb-3 flex items-center justify-between gap-3">
                      <span className="practice-icon mb-0" aria-hidden="true"><Icon size={22} strokeWidth={1.7} /></span>
                      <span className="chip chip-soft">{t.time}</span>
                    </div>
                    <h3 className="mb-1 text-base font-semibold">{t.t}</h3>
                    <p className="text-sm text-muted-foreground">{t.d}</p>
                    <span className="more mt-4">{t.action} <ArrowRight size={15} className="arrow" aria-hidden="true" /></span>
                  </Link>
                );
              })}
            </div>
          </Section>
        </div>
      </Wrap>

      <Wrap>
        <div className="reveal" data-reveal>
          <section className="py-8 md:py-12">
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
                    {KOREA_DESK_POINTS.map((point) => <li key={point}>{point}</li>)}
                  </ul>
                  <Ext href={KOREA_DESK} className="kd-btn">Korea Desk 공식 페이지 <ArrowRight size={15} aria-hidden="true" /></Ext>
                </div>
                <div className="kd-stage">
                  <div className="kd-plate" aria-hidden="true" />
                  <figure className="kd-card">
                    <p className="kd-card-org">Brabners LLP</p>
                    <p className="kd-card-title">Korea Desk</p>
                    <span className="kd-card-rule" aria-hidden="true" />
                    <p className="kd-card-ko">한국과 영국을 잇는<br />한국어 지원 창구</p>
                    <figcaption className="kd-card-foot">
                      <span className="kd-card-dot" aria-hidden="true" />
                      <span><strong>Euri Yoon</strong><small>{LAWYER.titleEn}</small></span>
                    </figcaption>
                  </figure>
                </div>
              </div>
            </div>
          </section>
        </div>
      </Wrap>

      <Wrap>
        <div className="reveal" data-reveal>
          <section className="cta-band-wrap" aria-labelledby="cta-band-title">
            <div className="cta-band">
              <p className="cta-band-eyebrow">Contact</p>
              <h2 id="cta-band-title" className="cta-band-title">{CTA_BAND.title}</h2>
              <p className="cta-band-body">{CTA_BAND.body}</p>
              <div className="cta-band-actions">
                <Link to="/contact" className="cta-band-btn">{CTA_BAND.primary} <ArrowRight size={16} aria-hidden="true" /></Link>
                <Ext href={YOUTUBE} className="cta-band-btn cta-band-btn-ghost"><Youtube size={17} aria-hidden="true" /> {CTA_BAND.secondary}</Ext>
              </div>
            </div>
          </section>
        </div>
      </Wrap>

      <SectionRail />
    </>
  );
}
