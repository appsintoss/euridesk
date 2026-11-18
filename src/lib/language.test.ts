import { describe, expect, it } from "vitest";
import { languageAlternates } from "./content";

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