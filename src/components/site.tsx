import { Link, useRouterState } from "@tanstack/react-router";
import { useEffect, useState, type ReactNode } from "react";
import { Menu, X, ArrowRight, ArrowUp } from "lucide-react";
import { KOREA_DESK, PUBLISHED, PROFILE_SLOTS, PROFILE_SLOTS_EN, DISCLAIMER_KO, DISCLAIMER_EN, type QA } from "@/lib/content";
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
  const english = useRouterState({ select: (state) => state.location.pathname === "/en" || state.location.pathname.startsWith("/en/") });
  const nav = english ? [{ to: "/en", label: "About" }, { to: "/en/korea-entry-checklist", label: "Korea entry" }] as const : NAV;
  const linkCls = "text-sm text-muted-foreground hover:text-foreground";
  const active = { className: "text-sm font-medium text-foreground" };
  return (
    <header className="sticky top-0 z-20 border-b bg-card">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-5 py-3">
        <Link to={english ? "/en" : "/"} className="font-serif text-xl font-bold tracking-wide" onClick={() => setOpen(false)}>
          Euri Yoon
          <small className="block font-sans text-xs font-normal tracking-normal text-muted-foreground">Solicitor · Brabners</small>
        </Link>
        <nav className="hidden gap-6 md:flex">
          {nav.map((n) => <Link key={n.to} to={n.to} className={linkCls} activeProps={active}>{n.label}</Link>)}
        </nav>
        <div className="flex shrink-0 items-center gap-2">
          <nav aria-label={english ? "Language" : "언어 선택"} className="flex items-center gap-0.5">
            <Button asChild size="sm" variant={english ? "ghost" : "secondary"}><Link to="/" lang="ko" aria-current={!english ? "page" : undefined} onClick={() => setOpen(false)}>KO</Link></Button>
            <span className="text-muted-foreground" aria-hidden="true">/</span>
            <Button asChild size="sm" variant={english ? "secondary" : "ghost"}><Link to="/en" lang="en" aria-current={english ? "page" : undefined} onClick={() => setOpen(false)}>EN</Link></Button>
          </nav>
        <Button variant="outline" size="icon" className="md:hidden" aria-label={english ? "Open menu" : "메뉴 열기"} aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? <X size={18} /> : <Menu size={18} />}
        </Button>
        </div>
      </div>
      {open && (
        <nav className="flex flex-col border-t px-5 py-2 md:hidden">
          {nav.map((n) => <Link key={n.to} to={n.to} onClick={() => setOpen(false)} className="py-2.5 text-muted-foreground" activeProps={{ className: "py-2.5 font-medium text-foreground" }}>{n.label}</Link>)}
        </nav>
      )}
    </header>
  );
}

export function Footer() {
  const english = useRouterState({ select: (state) => state.location.pathname === "/en" || state.location.pathname.startsWith("/en/") });
  return (
    <footer className="mt-16 border-t bg-card">
      <div className="mx-auto max-w-5xl px-5 py-8 text-sm text-muted-foreground">
        <p>{english ? "This site provides general information, not legal or tax advice. Consult a professional about your individual circumstances." : "본 사이트의 내용은 일반적인 정보 제공 목적이며 법률·세무 자문이 아닙니다. 개별 사안은 전문가와 상담하세요."}</p>
        <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1">{(english ? PROFILE_SLOTS_EN : PROFILE_SLOTS).map((slot) => <li key={slot}>{slot}</li>)}</ul>
        <p className="mt-2">© 2026 Euri Yoon · <Ext href={KOREA_DESK} className="underline">Brabners Korea Desk</Ext> · {english ? "Updated" : "최종 업데이트"} {PUBLISHED}</p>
      </div>
    </footer>
  );
}

export const btn = "inline-flex items-center gap-1.5 rounded-md bg-primary px-5 py-2.5 text-[15px] font-medium text-primary-foreground hover:opacity-90";
export const btnGhost = "inline-flex items-center gap-1.5 rounded-md border bg-transparent px-5 py-2.5 text-[15px] font-medium hover:bg-soft";

export function Wrap({ children, narrow }: { children: ReactNode; narrow?: boolean }) {
  return <div className={`mx-auto px-5 ${narrow ? "max-w-3xl" : "max-w-5xl"}`}>{children}</div>;
}

export function Section({ title, lead, children }: { title: string; lead?: string; children: ReactNode }) {
  return (
    <section className="py-8">
      <h2 className="mb-2 text-2xl font-bold">{title}</h2>
      {lead && <p className="mb-5 text-muted-foreground">{lead}</p>}
      {children}
    </section>
  );
}

export const grid = "grid gap-3.5 sm:grid-cols-2 lg:grid-cols-[repeat(auto-fit,minmax(220px,1fr))]";
export const cardLink = "card block transition-colors hover:border-primary";

export function Faqs({ items }: { items: QA[] }) {
  return (
    <div className="divide-y rounded-lg border bg-card">
      {items.map(([q, a]) => (
        <details key={q} className="group px-4 py-3">
          <summary className="cursor-pointer list-none font-medium marker:hidden flex justify-between gap-3">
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
    <div className="mt-8 rounded-lg bg-warn p-4 text-sm text-warn-foreground">
      <p className="mb-2">{DISCLAIMER_KO}</p>
      <p lang="en">{DISCLAIMER_EN}</p>
    </div>
  );
}

export function Cta({ text, label }: { text: string; label: string }) {
  return (
    <div className="mt-6 rounded-lg border border-primary/30 bg-soft p-5">
      <p className="mb-3 text-[15px]">{text}</p>
      <Ext href={KOREA_DESK} className={btn}>{label} <ArrowRight size={16} /></Ext>
    </div>
  );
}

export function DraftBadge() {
  return <span className="inline-block rounded-full border px-3 py-0.5 text-xs font-medium text-muted-foreground">Brabners 세무 가이드 초안 (Proposed Draft)</span>;
}

export function Crumb({ to, label, current }: { to: "/tools" | "/insights"; label: string; current: string }) {
  return <div className="mb-3 text-sm text-muted-foreground"><Link to={to} className="underline">{label}</Link> / {current}</div>;
}

export function ToolShell({ title, sub, note, children }: { title: string; sub: string; note?: string; children: ReactNode }) {
  return (
    <Wrap narrow>
      <div className="py-10">
        <Crumb to="/tools" label="Tools" current={title} />
        <h1 className="mb-2 text-3xl font-bold">{title}</h1>
        <p className="mb-6 text-muted-foreground">{sub}</p>
        <div className="card p-6">{children}</div>
        {note && <p className="mt-4 text-sm text-muted-foreground">{note}</p>}
      </div>
    </Wrap>
  );
}

export const field = "mt-1 w-full rounded-md border bg-background px-3 py-2.5 text-base";
export const label = "mt-4 block text-sm font-medium first:mt-0";

export function SiteEffects() {
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    document.documentElement.classList.add("js");
    const bg = document.getElementById("heroBg");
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
    const els = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    if (!els.length) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("is-in"));
      return;
    }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-in");
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: "0px 0px -6% 0px", threshold: 0.06 });
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [pathname]);

  const toTop = () => window.scrollTo({ top: 0, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });

  return (
    <button type="button" className={`to-top${showTop ? " is-on" : ""}`} onClick={toTop} aria-label="맨 위로" tabIndex={showTop ? 0 : -1}>
      <ArrowUp size={18} aria-hidden="true" />
    </button>
  );
}
