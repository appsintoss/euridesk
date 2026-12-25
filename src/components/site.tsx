import { Link, useRouterState } from "@tanstack/react-router";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { Menu, X, ArrowRight, ArrowUp, ShieldCheck } from "lucide-react";
import { KOREA_DESK, LAWYER, PUBLISHED, PROFILE_SLOTS, PROFILE_SLOTS_EN, DISCLAIMER_KO, DISCLAIMER_EN, type QA } from "@/lib/content";
import { Button } from "@/components/ui/button";

const NAV = [
  { to: "/about", label: "소개" },
  { to: "/insights", label: "Insights" },
  { to: "/faq", label: "FAQ" },
  { to: "/tools", label: "Tools" },
  { to: "/speaking", label: "Speaking" },
  { to: "/contact", label: "Contact" },
] as const;

export function Ext({ href, children, className }: { href: string; children: ReactNode; className?: string }) {
  return <a href={href} target="_blank" rel="noopener" className={className}>{children}</a>;
}

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const sheetRef = useRef<HTMLDivElement>(null);
  const english = useRouterState({ select: (state) => state.location.pathname === "/en" || state.location.pathname.startsWith("/en/") });
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const nav = english ? [{ to: "/en", label: "About" }, { to: "/en/korea-entry-checklist", label: "Korea entry" }] as const : NAV;
  const linkCls = "nav-link text-sm text-muted-foreground hover:text-foreground";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    const first = sheetRef.current?.querySelector<HTMLElement>("a, button");
    first?.focus();
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className={`site-header sticky top-0 z-30 border-b bg-card${scrolled ? " is-scrolled" : ""}`}>
      <div className="mx-auto flex max-w-[1120px] items-center justify-between px-5 py-3">
        <Link to={english ? "/en" : "/"} className="font-serif text-xl font-bold tracking-wide" onClick={() => setOpen(false)}>
          Euri Yoon
          <small className="block font-sans text-xs font-normal tracking-normal text-muted-foreground">{LAWYER.titleShort}</small>
        </Link>
        <nav className="hidden gap-6 md:flex" aria-label={english ? "Primary" : "주요 메뉴"}>
          {nav.map((n) => <Link key={n.to} to={n.to} className={linkCls} activeProps={{ className: `${linkCls} is-active` }}>{n.label}</Link>)}
        </nav>
        <div className="flex shrink-0 items-center gap-2">
          <nav aria-label={english ? "Language" : "언어 선택"} className="flex items-center gap-0.5">
            <Button asChild size="sm" variant={english ? "ghost" : "secondary"}><Link to="/" lang="ko" aria-current={!english ? "page" : undefined}>KO</Link></Button>
            <span className="text-muted-foreground" aria-hidden="true">/</span>
            <Button asChild size="sm" variant={english ? "secondary" : "ghost"}><Link to="/en" lang="en" aria-current={english ? "page" : undefined}>EN</Link></Button>
          </nav>
          <Button
            ref={toggleRef}
            variant="outline"
            size="icon"
            className="md:hidden"
            aria-label={english ? "Open menu" : "메뉴 열기"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen(!open)}
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </Button>
        </div>
      </div>
      {open && (
        <div id="mobile-menu" ref={sheetRef} className="mobile-sheet md:hidden" role="dialog" aria-modal="true" aria-label={english ? "Menu" : "메뉴"}>
          <nav className="flex flex-col px-4 py-3" aria-label={english ? "Mobile" : "모바일 메뉴"}>
            {nav.map((n) => (
              <Link key={n.to} to={n.to} onClick={() => setOpen(false)} className="mobile-link" activeProps={{ className: "mobile-link is-active" }}>{n.label}</Link>
            ))}
            <Link to="/contact" onClick={() => setOpen(false)} className="mobile-link is-cta">문의하기 <ArrowRight size={16} aria-hidden="true" /></Link>
          </nav>
        </div>
      )}
    </header>
  );
}

export function Footer() {
  const english = useRouterState({ select: (state) => state.location.pathname === "/en" || state.location.pathname.startsWith("/en/") });
  const slots = english ? PROFILE_SLOTS_EN : PROFILE_SLOTS;
  return (
    <footer className="mt-16 border-t bg-card">
      <div className="mx-auto max-w-[1120px] px-5 py-10 text-sm text-muted-foreground">
        <p>{english ? "This site provides general information, not legal or tax advice. Consult a professional about your individual circumstances." : "본 사이트의 내용은 일반적인 정보 제공 목적이며 법률·세무 자문이 아닙니다. 개별 사안은 전문가와 상담하세요."}</p>
        {slots.length > 0 && <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1">{slots.map((slot) => <li key={slot}>{slot}</li>)}</ul>}
        <p className="mt-3">© 2026 Euri Yoon · <Ext href={KOREA_DESK} className="underline">Brabners Korea Desk</Ext> · {english ? "Updated" : "최종 업데이트"} {PUBLISHED}</p>
        <p className="mt-1">
          <Ext href={LAWYER.sraUrl} className="underline">{english ? `SRA number ${LAWYER.sraId}` : `SRA 번호 ${LAWYER.sraId}`}</Ext>
        </p>
      </div>
    </footer>
  );
}

export const btn = "inline-flex min-h-11 items-center justify-center gap-1.5 rounded-full bg-primary px-6 py-2.5 text-[15px] font-medium text-primary-foreground transition hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary";
export const btnGhost = "inline-flex min-h-11 items-center justify-center gap-1.5 rounded-full border bg-transparent px-6 py-2.5 text-[15px] font-medium transition hover:bg-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary";

export function Wrap({ children, narrow }: { children: ReactNode; narrow?: boolean }) {
  return <div className={`mx-auto px-5 ${narrow ? "max-w-3xl" : "max-w-[1120px]"}`}>{children}</div>;
}

export function Section({ title, lead, eyebrow, children, id }: { title: string; lead?: string; eyebrow?: string; children: ReactNode; id?: string }) {
  return (
    <section className="site-section" id={id}>
      {eyebrow && <p className="eyebrow mb-2">{eyebrow}</p>}
      <h2 className="mb-2 text-2xl font-bold md:text-[1.75rem]">{title}</h2>
      {lead && <p className="mb-6 text-muted-foreground">{lead}</p>}
      {children}
    </section>
  );
}

export const grid = "grid gap-4 sm:grid-cols-2 lg:grid-cols-[repeat(auto-fit,minmax(220px,1fr))]";
export const cardLink = "card card-interactive block focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary";

// 목록 카드 썸네일: 제목이 들어간 OG 이미지 대신 제목 없는 그라디언트를 쓴다(og:image 메타는 공유용으로 그대로 유지).
export function ColumnThumb({ tone, className = "" }: { tone?: string; className?: string }) {
  return <div aria-hidden="true" className={`column-thumb${tone === "gold" ? " is-gold" : ""}${className ? ` ${className}` : ""}`} />;
}

export function Faqs({ items }: { items: QA[] }) {
  return (
    <div className="divide-y rounded-2xl border bg-card">
      {items.map(([q, a]) => (
        <details key={q} className="group px-4 py-3">
          <summary className="flex cursor-pointer list-none justify-between gap-3 font-medium marker:hidden">
            {q}<span className="text-muted-foreground transition-transform group-open:rotate-45">+</span>
          </summary>
          <p className="mt-2 text-[15px] text-muted-foreground">{a}</p>
        </details>
      ))}
    </div>
  );
}

export function Disclaimer() {
  return (
    <div className="mt-8 rounded-2xl bg-warn p-4 text-sm text-warn-foreground">
      <p className="mb-2">{DISCLAIMER_KO}</p>
      <p lang="en">{DISCLAIMER_EN}</p>
    </div>
  );
}

export function Cta({ text, label }: { text: string; label: string }) {
  return (
    <div className="mt-6 rounded-2xl border border-primary/30 bg-soft p-5">
      <p className="mb-3 text-[15px]">{text}</p>
      <Ext href={KOREA_DESK} className={btn}>{label} <ArrowRight size={16} aria-hidden="true" /></Ext>
    </div>
  );
}

export function DraftBadge() {
  return <span className="inline-block rounded-full border px-3 py-0.5 text-xs font-medium text-muted-foreground">Brabners 세무 가이드 초안 (Proposed Draft)</span>;
}

export function Crumb({ to, label, current }: { to: "/tools" | "/insights"; label: string; current: string }) {
  return <div className="mb-3 text-sm text-muted-foreground"><Link to={to} className="underline">{label}</Link> / {current}</div>;
}

export function ToolShell({ title, sub, note, related, children }: { title: string; sub: string; note?: string; related?: { to: string; label: string }; children: ReactNode }) {
  return (
    <Wrap narrow>
      <div className="py-10 md:py-14">
        <Crumb to="/tools" label="Tools" current={title} />
        <h1 className="mb-2 text-3xl font-bold md:text-4xl">{title}</h1>
        <p className="mb-3 text-muted-foreground">{sub}</p>
        <p className="mb-6 inline-flex items-center gap-1.5 rounded-full bg-soft px-3 py-1 text-xs font-medium text-muted-foreground">
          <ShieldCheck size={14} aria-hidden="true" /> 입력값은 저장되지 않습니다 · 브라우저에서만 계산
        </p>
        <div className="card p-6">{children}</div>
        {note && <p className="mt-4 text-sm text-muted-foreground">{note}</p>}
        {related && (
          <p className="mt-4 text-sm">
            관련 글: <Link to={related.to} className="font-medium underline underline-offset-4">{related.label} →</Link>
          </p>
        )}
      </div>
    </Wrap>
  );
}

export const field = "mt-1 w-full rounded-xl border bg-background px-3 py-2.5 text-base";
export const label = "mt-4 block text-sm font-medium first:mt-0";

export function StickyCta() {
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const hidden = pathname === "/contact" || pathname.startsWith("/contact/") || pathname.startsWith("/admin") || pathname.startsWith("/info");
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (hidden) {
      setShow(false);
      return;
    }
    const onScroll = () => {
      const hero = document.getElementById("hero");
      if (hero) setShow(hero.getBoundingClientRect().bottom < 80);
      else setShow(window.scrollY > 240);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [pathname, hidden]);

  if (hidden) return null;
  return (
    <Link to="/contact" className={`sticky-cta${show ? " is-on" : ""}`} tabIndex={show ? 0 : -1} aria-hidden={!show}>
      문의하기 <ArrowRight size={16} aria-hidden="true" />
    </Link>
  );
}

export function SiteEffects() {
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    document.documentElement.classList.add("js");
    const bg = document.getElementById("heroBg");
    if (reduce && bg) bg.style.removeProperty("--hero-shift");
    let raf = 0;
    const onScroll = () => {
      setShowTop(window.scrollY > 380);
      if (bg && !reduce && !raf) {
        raf = requestAnimationFrame(() => {
          raf = 0;
          bg.style.setProperty("--hero-shift", `${(Math.min(window.scrollY, 500) * 0.2).toFixed(1)}px`);
        });
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [pathname]);

  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>(".reveal"));
    if (!els.length) return;
    els.forEach((el) => el.classList.remove("is-in", "is-static"));
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("is-in", "is-static"));
      return;
    }
    const vh = window.innerHeight;
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-in");
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: "0px 0px -10% 0px", threshold: 0.15 });
    els.forEach((el) => {
      // 첫 화면 안에 있는 요소는 즉시 노출한다.
      if (el.getBoundingClientRect().top < vh) el.classList.add("is-in", "is-static");
      else io.observe(el);
    });
    return () => io.disconnect();
  }, [pathname]);

  const toTop = () => window.scrollTo({ top: 0, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });

  return (
    <button type="button" className={`to-top${showTop ? " is-on" : ""}`} onClick={toTop} aria-label="맨 위로" tabIndex={showTop ? 0 : -1}>
      <ArrowUp size={18} aria-hidden="true" />
    </button>
  );
}
