import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Building2, Home as HomeIcon, Users, Youtube, type LucideIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Wrap, Ext, Disclaimer, grid, cardLink } from "@/components/site";
import {
  AUDIENCES_EN,
  CTA_BAND_EN,
  KOREA_DESK,
  LAWYER,
  PROFILE_URL,
  PRACTICE_AREAS,
  PROCESS_STEPS_EN,
  TRUST_STATS_EN,
  YOUTUBE,
  pageHead,
} from "@/lib/content";

export const Route = createFileRoute("/en/")({
  head: () => pageHead("Euri Yoon | UK–Korea business and tax", "Meet Euri Yoon, a Brabners Tax Partner and Head of Korea Desk working in English tax law. General UK–Korea business information and official enquiries.", "/en"),
  component: EnglishHome,
});

const AUDIENCE_ICONS: Record<(typeof AUDIENCES_EN)[number]["icon"], LucideIcon> = {
  building: Building2,
  people: Users,
  property: HomeIcon,
};

function EnglishHome() {
  return (
    <Wrap>
      <section className="py-14 md:py-20">
        <h1 className="mb-4 text-4xl font-bold md:text-5xl">Euri Yoon</h1>
        <p className="mb-3 text-xl font-serif">UK–Korea business and tax</p>
        <p className="mb-7 max-w-2xl text-muted-foreground">Euri is a Tax Partner and Head of Korea Desk in Brabners’ {LAWYER.team.toLowerCase()} team, a Solicitor (CTA, ACMA, MBA) and an expert in English tax law. She leads Brabners Korea Desk, connecting Korean and UK businesses.</p>
        <div className="flex flex-wrap gap-2">
          <Button asChild className="h-auto whitespace-normal py-3"><Ext href={KOREA_DESK}>Brabners Korea Desk enquiries ↗</Ext></Button>
          <Button asChild variant="outline" className="h-auto whitespace-normal py-3"><Link to="/en/korea-entry-checklist/">Korea entry checklist →</Link></Button>
        </div>
      </section>

      <section className="border-t py-8">
        <p className="eyebrow mb-2">Trust &amp; Experience</p>
        <h2 className="mb-5 text-2xl font-bold">Experience and credentials</h2>
        <div className="trust-stats trust-stats-en">
          {TRUST_STATS_EN.map((stat) => (
            <div key={stat.label}>
              <span className="stat-num">{stat.value}{stat.suffix.startsWith("+") ? null : " "}<small>{stat.suffix}</small></span>
              <p className="stat-label">{stat.label}</p>
              <p className="stat-note">{stat.note}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="border-t py-8">
        <p className="eyebrow mb-2">Who It Helps</p>
        <h2 className="mb-2 text-2xl font-bold">Who this is for</h2>
        <p className="mb-5 max-w-3xl text-muted-foreground">Support for companies and individuals making their first UK decisions.</p>
        <div className="grid gap-4 md:grid-cols-3">
          {AUDIENCES_EN.map((audience) => {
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
      </section>

      <section className="border-t py-8">
        <h2 className="mb-4 text-2xl font-bold">Profile and credentials</h2>
        <p className="mb-4 max-w-3xl text-muted-foreground">Her published practice includes corporate and commercial tax, UK and cross-border M&A, private equity transactions, corporate reorganisations and property tax structuring.</p>
        <p className="mb-4 max-w-3xl text-muted-foreground">Solicitor, CTA, ACMA, MBA — a UK-qualified solicitor, tax adviser and accountant. Member of The Law Society of England and Wales, the Chartered Institute of Taxation (CIOT) and the Chartered Institute of Management Accountants (CIMA).</p>
        <Ext href={PROFILE_URL} className="text-sm underline underline-offset-4">Brabners official profile ↗</Ext>
        <p className="mt-4 text-sm text-muted-foreground">Speaker at a Korea–UK seminar on 3 December 2026; several consultation enquiries followed.</p>
      </section>

      <section className="border-t py-8">
        <h2 className="mb-4 text-2xl font-bold">Practice-area overview</h2>
        <div className={grid}>{PRACTICE_AREAS.map((area) => <article key={area.en} className="card"><h3 className="text-lg font-semibold">{area.en}</h3></article>)}</div>
      </section>

      <section className="border-t py-8">
        <p className="eyebrow mb-2">How It Works</p>
        <h2 className="mb-2 text-2xl font-bold">How a consultation works</h2>
        <p className="mb-5 max-w-3xl text-muted-foreground">From your first message to a clear outline of the scope and next steps.</p>
        <ol className="process-grid">
          {PROCESS_STEPS_EN.map((step) => (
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
      </section>

      <section className="border-t py-8">
        <h2 className="mb-3 text-2xl font-bold">Brabners Korea Desk</h2>
        <p className="mb-5 max-w-3xl text-muted-foreground">Use the official Korea Desk enquiry channel to discuss UK–Korea matters and confirm the appropriate advisers and scope of support. This site does not offer Korean-law advice or create a formal engagement.</p>
        <Button asChild className="h-auto whitespace-normal py-3"><Ext href={KOREA_DESK}>Contact Brabners Korea Desk ↗</Ext></Button>
        <Disclaimer />
      </section>

      <section className="cta-band-wrap pt-4" aria-labelledby="en-cta-band-title">
        <div className="cta-band">
          <p className="cta-band-eyebrow">Contact</p>
          <h2 id="en-cta-band-title" className="cta-band-title">{CTA_BAND_EN.title}</h2>
          <p className="cta-band-body">{CTA_BAND_EN.body}</p>
          <div className="cta-band-actions">
            <Link to="/contact/" className="cta-band-btn">{CTA_BAND_EN.primary} <ArrowRight size={16} aria-hidden="true" /></Link>
            <Ext href={YOUTUBE} className="cta-band-btn cta-band-btn-ghost"><Youtube size={17} aria-hidden="true" /> {CTA_BAND_EN.secondary}</Ext>
          </div>
        </div>
      </section>
    </Wrap>
  );
}
