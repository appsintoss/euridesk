import { createFileRoute, Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Wrap, Ext, Disclaimer } from "@/components/site";
import { KOREA_DESK, KOREA_ENTRY, pageHead } from "@/lib/content";

export const Route = createFileRoute("/en/korea-entry-checklist")({
  head: () => pageHead("Korea entry checklist | Euri Yoon · Brabners Korea Desk", "An introductory Korea market-entry checklist for UK and global businesses: structure, investment, tax, people, contracts and local adviser review. General information only.", "/en/korea-entry-checklist"),
  component: KoreaEntryGuide,
});

function KoreaEntryGuide() {
  return (
    <Wrap narrow>
      <article className="py-10">
        <Link to="/en/" className="text-sm text-muted-foreground underline underline-offset-4">Euri Yoon / Korea entry</Link>
        <h1 className="mb-4 mt-4 text-3xl font-bold md:text-4xl">Korea entry checklist</h1>
        <p className="mb-6 text-muted-foreground">An introductory planning guide for UK and global businesses considering Korea. These are topics for review with qualified Korean advisers, not legal advice, a complete compliance checklist or confirmation that your business meets any requirements.</p>
        <ol className="divide-y border-y">
          {KOREA_ENTRY.map(([title, detail], index) => <li key={title} className="py-6"><h2 className="mb-2 text-xl font-bold">{index + 1}. {title}</h2><p className="text-muted-foreground">{detail}</p></li>)}
        </ol>
        <p className="mt-5 text-sm text-muted-foreground">Applicable thresholds, deadlines, fees and sector-specific requirements should be reviewed with qualified local advisers for the proposed activities.</p>
        <section className="mt-8 border-t pt-6">
          <h2 className="mb-3 text-2xl font-bold">Discuss your UK–Korea plans</h2>
          <p className="mb-5 text-muted-foreground">Contact Brabners Korea Desk to discuss the scope of support and any need for Korean legal and tax advisers. Advice is provided only following the appropriate Official Engagement procedures.</p>
          <Button asChild className="h-auto whitespace-normal py-3"><Ext href={KOREA_DESK}>Brabners Korea Desk official enquiries ↗</Ext></Button>
          <Disclaimer />
        </section>
      </article>
    </Wrap>
  );
}