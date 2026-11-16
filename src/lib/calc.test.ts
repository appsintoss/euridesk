import { describe, it, expect } from "vitest";
import { salary, sdltNonResidential, residency } from "./calc";

describe("calculators", () => {
  it("SDLT on £1,000,000 commercial is £39,500", () => {
    expect(sdltNonResidential(1000000).tax).toBe(39500);
  });
  it("SDLT is £0 up to £150,000", () => {
    expect(sdltNonResidential(150000).tax).toBe(0);
  });
  it("salary £60,000: tax £11,432, NI £3,210.60", () => {
    const r = salary(60000);
    expect(r.tax).toBeCloseTo(11432, 2);
    expect(r.ni).toBeCloseTo(3210.6, 2);
  });
  it("personal allowance is fully withdrawn at £125,140", () => {
    expect(salary(125140).pa).toBe(0);
  });
  it("183+ days means likely resident", () => {
    expect(residency(183, false).outcome).toBe("resident");
  });
  it("threshold is 16 days with prior residence, 46 without", () => {
    expect(residency(15, true).outcome).toBe("nonresident");
    expect(residency(16, true).outcome).toBe("ties");
    expect(residency(45, false).outcome).toBe("nonresident");
  });
});
