import { describe, expect, it } from "vitest";
import { nextStep, tiesNeeded } from "./logic";

const base = { "uk-days-current": 100, "resident-prev-3-years": true, "overseas-work-days": false, "uk-home": false, "uk-work-hours": false } as const;

describe("SRT sufficient-ties thresholds (GOV.UK RDR3)", () => {
  it("Table A — previously UK resident", () => {
    expect(tiesNeeded(16, true)).toBe(4);
    expect(tiesNeeded(45, true)).toBe(4);
    expect(tiesNeeded(46, true)).toBe(3);
    expect(tiesNeeded(90, true)).toBe(3);
    expect(tiesNeeded(91, true)).toBe(2);
    expect(tiesNeeded(120, true)).toBe(2);
    expect(tiesNeeded(121, true)).toBe(1);
  });
  it("Table B — not previously UK resident", () => {
    expect(tiesNeeded(46, false)).toBe(4);
    expect(tiesNeeded(90, false)).toBe(4);
    expect(tiesNeeded(91, false)).toBe(3);
    expect(tiesNeeded(120, false)).toBe(3);
    expect(tiesNeeded(121, false)).toBe(2);
  });
});

describe("SRT automatic tests", () => {
  it("183 days or more is resident", () => {
    const step = nextStep({ "uk-days-current": 183 });
    expect(step.kind).toBe("result");
    if (step.kind === "result") expect(step.result.status).toBe("resident");
  });
  it("previous resident under 16 days is non-resident", () => {
    const step = nextStep({ "uk-days-current": 15, "resident-prev-3-years": true });
    if (step.kind === "result") expect(step.result.status).toBe("non-resident");
  });
  it("not previously resident under 46 days is non-resident", () => {
    const step = nextStep({ "uk-days-current": 45, "resident-prev-3-years": false });
    if (step.kind === "result") expect(step.result.status).toBe("non-resident");
  });
  it("overseas full-time work with <91 days and <31 UK work days is non-resident", () => {
    const step = nextStep({
      "uk-days-current": 60,
      "resident-prev-3-years": true,
      "overseas-work-days": true,
      "uk-work-days": 20,
    });
    if (step.kind === "result") expect(step.result.status).toBe("non-resident");
  });
  it("UK home test is resident", () => {
    const step = nextStep({ ...base, "uk-home": true });
    if (step.kind === "result") expect(step.result.status).toBe("resident");
  });
});

describe("SRT sufficient-ties evaluation", () => {
  it("previously resident: 30 days + 3 ties is not enough (needs 4)", () => {
    const step = nextStep({ ...base, "uk-days-current": 30, "family-tie": true, "accommodation-tie": true, "work-tie": true, "90-day-tie": false, "country-tie": false });
    expect(step.kind).toBe("result");
    if (step.kind === "result") expect(step.result.status).toBe("non-resident");
  });
  it("previously resident: 30 days + 4 ties is resident", () => {
    const step = nextStep({ ...base, "uk-days-current": 30, "family-tie": true, "accommodation-tie": true, "work-tie": true, "90-day-tie": true, "country-tie": false });
    if (step.kind === "result") expect(step.result.status).toBe("resident");
  });
  it("not previously resident: country tie is not counted", () => {
    const step = nextStep({
      ...base,
      "uk-days-current": 100,
      "resident-prev-3-years": false,
      "family-tie": true,
      "accommodation-tie": true,
      "work-tie": false,
      "90-day-tie": false,
      "country-tie": true,
    });
    if (step.kind === "result") {
      expect(step.result.status).toBe("non-resident");
      expect(step.result.tiesCount).toBe(2);
      expect(step.result.tiesNeeded).toBe(3);
    }
  });
  it("not previously resident: 100 days + 3 ties is resident", () => {
    const step = nextStep({
      ...base,
      "uk-days-current": 100,
      "resident-prev-3-years": false,
      "family-tie": true,
      "accommodation-tie": true,
      "work-tie": true,
      "90-day-tie": false,
    });
    if (step.kind === "result") expect(step.result.status).toBe("resident");
  });
  it("prev resident 150 days needs 1 tie", () => {
    const step = nextStep({ ...base, "uk-days-current": 150, "family-tie": false, "accommodation-tie": false, "work-tie": false, "90-day-tie": false, "country-tie": true });
    if (step.kind === "result") expect(step.result.status).toBe("resident");
  });
});
