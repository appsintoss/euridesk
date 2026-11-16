import { Link } from "@tanstack/react-router";
import { useState, type ReactNode } from "react";
import { Menu, X, ArrowRight } from "lucide-react";
import { KOREA_DESK, PUBLISHED, type QA } from "@/lib/content";

const NAV = [
  { to: "/about", label: "소개" },
  { to: "/insights", label: "Insights" },
  { to: "/faq", label: "FAQ" },
  { to: "/tools", label: "Tools" },
  { to: "/contact", label: "Contact" },
] as const;

export function Ext({ href, children, className }: { href: string; children: ReactNode; className?: string }) {
  return <a href={href} target="_blank" rel="noopener" className={className}>{children}</a>;
}

export function Header() {
  const [open, setOpen] = useState(false);
  const linkCls = "text-sm text-muted-foreground hover:text-foreground";
  const active = { className: "text-sm font-medium text-foreground" };
  return (
    <header className="sticky top-0 z-20 border-b bg-card">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-5 py-3">
        <Link to="/" className="font-serif text-xl font-bold tracking-wide" onClick={() => setOpen(false)}>
          Euri Yoon
          <small className="block font-sans text-xs font-normal tracking-normal text-muted-foreground">Solicitor · Brabners</small>
        </Link>
        <nav className="hidden gap-6 md:flex">
          {NAV.map((n) => <Link key={n.to} to={n.to} className={linkCls} activeProps={active}>{n.label}</Link>)}
        </nav>
        <button className="md:hidden rounded-md border p-2" aria-label="메뉴 열기" aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>
      {open && (
        <nav className="flex flex-col border-t px-5 py-2 md:hidden">
          {NAV.map((n) => <Link key={n.to} to={n.to} onClick={() => setOpen(false)} className="py-2.5 text-muted-foreground" activeProps={{ className: "py-2.5 font-medium text-foreground" }}>{n.label}</Link>)}
        </nav>
      )}
    </header>
  );
}

export function Footer() {
  return (
    <footer className="mt-16 border-t bg-card">
      <div className="mx-auto max-w-5xl px-5 py-8 text-sm text-muted-foreground">
        <p>본 사이트의 내용은 일반적인 정보 제공 목적이며 법률·세무 자문이 아닙니다. 개별 사안은 전문가와 상담하세요.</p>
        <p className="mt-2">© 2026 Euri Yoon · <Ext href={KOREA_DESK} className="underline">Brabners Korea Desk</Ext> · 최종 업데이트 {PUBLISHED}</p>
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
      <p className="mb-2">이 정보와 결과는 일반적인 참고용이며 법률·세무 자문이 아닙니다. 개인 사정에 따라 달라질 수 있습니다.</p>
      <p lang="en">This tool provides an indicative estimate for general information purposes only. It does not constitute legal or tax advice and should not be relied upon. Outcomes depend on individual circumstances; please seek professional advice before acting.</p>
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
