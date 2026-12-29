import { describe, expect, it } from "vitest";
import { getPageLastmod, languageAlternates, siteUrl } from "./content";

describe("language equivalence", () => {
  it("pairs Korean and English home introductions reciprocally", () => {
    expect(languageAlternates("/")).toEqual([["ko", "/"], ["en", "/en"], ["x-default", "/"]]);
    expect(languageAlternates("/en")).toEqual(languageAlternates("/"));
  });
  it("does not label opposite-direction entry guides as translations", () => {
    expect(languageAlternates("/en/korea-entry-checklist")).toEqual([["en", "/en/korea-entry-checklist"]]);
    expect(languageAlternates("/tools/uk-entry-checklist")).toEqual([["ko", "/tools/uk-entry-checklist"]]);
  });
});
describe("canonical URLs and page dates", () => {
  it("adds a trailing slash to public page URLs", () => {
    expect(siteUrl("/about")).toBe("https://euriyoon.com/about/");
    expect(siteUrl("/en")).toBe("https://euriyoon.com/en/");
  });

  it("uses the page's own modification date with either path form", () => {
    expect(getPageLastmod("/about")).toBe("2026-12-25");
    expect(getPageLastmod("/about/")).toBe("2026-12-25");
    expect(getPageLastmod("/")).toBe("2026-12-29");
  });
});
