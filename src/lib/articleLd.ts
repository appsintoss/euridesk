import { PERSON_LD, PUBLISHED_ISO, faqLd, pageHead, type Column } from "./content";
export const articleHead = (c: Column) => {
  const h = pageHead(c.t, c.desc, c.to, [
    { "@context": "https://schema.org", "@type": "Article", headline: c.t, description: c.desc, datePublished: PUBLISHED_ISO, dateModified: PUBLISHED_ISO, inLanguage: "ko", author: PERSON_LD, publisher: { "@type": "Organization", name: "Brabners" } },
    faqLd(c.faq),
  ]);
  h.meta = h.meta.map((m) => ("property" in m && m.property === "og:type" ? { property: "og:type", content: "article" } : m));
  return h;
};
