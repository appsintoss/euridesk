import { B, PERSON_ID, PUBLISHED_ISO, assetUrl, breadcrumbLd, faqLd, pageHead, siteUrl, type Column } from "./content";

export const articleHead = (c: Column) => {
  const h = pageHead(
    c.t,
    c.desc,
    c.to,
    [
      {
        "@context": "https://schema.org",
        "@type": "Article",
        headline: c.t,
        description: c.desc,
        image: assetUrl(c.og),
        datePublished: PUBLISHED_ISO,
        dateModified: PUBLISHED_ISO,
        inLanguage: "ko",
        author: { "@id": PERSON_ID },
        publisher: { "@type": "Organization", name: "Brabners", url: B },
        mainEntityOfPage: { "@type": "WebPage", "@id": siteUrl(c.to) },
      },
      faqLd(c.faq),
      breadcrumbLd([["홈", "/"], ["Insights", "/insights"], [c.s, c.to]]),
    ],
    { image: c.og, imageAlt: `${c.t} · 윤유리 Solicitor, Brabners`, type: "article" },
  );
  return h;
};
