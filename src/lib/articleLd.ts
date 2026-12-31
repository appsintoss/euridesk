import {
  B,
  BRABNERS_LOGO,
  BRABNERS_SAME_AS,
  PERSON_ID,
  PUBLISHED_ISO,
  SITE_NAME,
  WEBSITE_ID,
  assetUrl,
  breadcrumbLd,
  faqLd,
  pageHead,
  siteUrl,
  type Column,
} from "./content";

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
        author: { "@type": "Person", "@id": PERSON_ID, name: "Euri Yoon", alternateName: "윤유리", url: siteUrl("/") },
        publisher: {
          "@type": "Organization",
          name: "Brabners",
          url: B,
          logo: { "@type": "ImageObject", url: BRABNERS_LOGO, width: 512, height: 512 },
          sameAs: BRABNERS_SAME_AS,
        },
        isPartOf: { "@type": "WebSite", "@id": WEBSITE_ID, url: siteUrl("/"), name: SITE_NAME },
        mainEntityOfPage: { "@type": "WebPage", "@id": siteUrl(c.to) },
      },
      faqLd(c.faq),
      breadcrumbLd([["홈", "/"], ["Insights", "/insights"], [c.s, c.to]]),
    ],
    { image: c.og, imageAlt: `${c.t} · 윤유리 Solicitor, Brabners`, type: "article" },
  );
  return h;
};
