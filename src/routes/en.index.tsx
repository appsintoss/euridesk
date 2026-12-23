import { createFileRoute, Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Wrap, Ext, Disclaimer, grid } from "@/components/site";
import { KOREA_DESK, PROFILE_URL, PROFILE_SLOTS_EN, PRACTICE_AREAS, pageHead } from "@/lib/content";

export const Route = createFileRoute("/en/")({
  head: () => pageHead("Euri Yoon | UK–Korea business and tax", "Meet Euri Yoon, a Brabners Partner and Solicitor working in English tax law and leading Korea Desk. General UK–Korea business information and official enquiries.", "/en"),
  component: EnglishHome,
});

function EnglishHome() {
  return (
    <Wrap>
      <section className="py-14 md:py-20">
        <h1 className="mb-4 text-4xl font-bold md:text-5xl">Euri Yoon</h1>
        <p className="mb-3 text-xl font-serif">UK–Korea business and tax</p>
        <p className="mb-7 max-w-2xl text-muted-foreground">Brabners’ official profile identifies Euri as a Partner in its corporate team, a Solicitor and an expert in English tax law. She leads Brabners Korea Desk, connecting Korean and UK businesses.</p>
        <div className="flex flex-wrap gap-2">
          <Button asChild className="h-auto whitespace-normal py-3"><Ext href={KOREA_DESK}>Brabners Korea Desk enquiries ↗</Ext></Button>
          <Button asChild variant="outline" className="h-auto whitespace-normal py-3"><Link to="/en/korea-entry-checklist">Korea entry checklist →</Link></Button>
        </div>
      </section>
      <section className="border-t py-8">
        <h2 className="mb-4 text-2xl font-bold">Profile and credentials</h2>
        <p className="mb-4 max-w-3xl text-muted-foreground">Her published practice includes corporate and commercial tax, UK and cross-border M&A, private equity transactions, corporate reorganisations and property tax structuring. The exact wording of credentials and service scope for this site remains subject to confirmation.</p>
        <ul className="mb-4 space-y-2 text-sm text-muted-foreground">{PROFILE_SLOTS_EN.map((slot) => <li key={slot}>{slot}</li>)}</ul>
        <Ext href={PROFILE_URL} className="text-sm underline underline-offset-4">Brabners official profile ↗</Ext>
        <p className="mt-4 text-sm text-muted-foreground">Speaker at a Korea–UK seminar on 3 December 2026; several consultation enquiries followed.</p>
      </section>
      <section className="border-t py-8">
        <h2 className="mb-4 text-2xl font-bold">Practice-area overview</h2>
        <div className={grid}>{PRACTICE_AREAS.map((area) => <article key={area.en} className="card"><h3 className="mb-3 text-lg font-semibold">{area.en}</h3><p className="text-sm text-muted-foreground">Detailed service scope: [To be confirmed]</p></article>)}</div>
      </section>
      <section className="border-t py-8">
        <h2 className="mb-3 text-2xl font-bold">Brabners Korea Desk</h2>
        <p className="mb-5 max-w-3xl text-muted-foreground">Use the official Korea Desk enquiry channel to discuss UK–Korea matters and confirm the appropriate advisers and scope of support. This site does not offer Korean-law advice or create a formal engagement.</p>
        <Button asChild className="h-auto whitespace-normal py-3"><Ext href={KOREA_DESK}>Contact Brabners Korea Desk ↗</Ext></Button>
        <Disclaimer />
      </section>
    </Wrap>
  );
}