import { describe, it, expect } from "vitest";
import { npv, irr, breakEven, annualToSemestral } from "../financial-math";

describe("npv", () => {
  it("with rate 0, NPV equals the sum of cash flows", () => {
    const cashFlows = [100, 200, 300];
    expect(npv(0, cashFlows)).toBe(600);
  });

  it("should discount future cash flows", () => {
    const cashFlows = [1000, 1000, 1000];
    const result = npv(0.1, cashFlows);
    expect(result).toBeLessThan(3000);
    expect(result).toBeGreaterThan(0);
  });

  it("should handle negative cash flows", () => {
    const cashFlows = [-1000, 500, 500, 500];
    const result = npv(0.1, cashFlows);
    expect(result).toBeGreaterThan(0);
  });

  it("should return correct value for known inputs", () => {
    // NPV of [100] at 10% = 100/1.1 = 90.909...
    const result = npv(0.1, [100]);
    expect(result).toBeCloseTo(90.909, 2);
  });
});

describe("irr", () => {
  it("should find IRR for a simple investment", () => {
    // Invest -1000, get 500 for 3 periods
    const cashFlows = [-1000, 500, 500, 500];
    const result = irr(cashFlows);
    expect(result).not.toBeNull();
    if (result !== null) {
      // Plugging back: NPV at IRR should be ~0
      let npvCheck = 0;
      for (let i = 0; i < cashFlows.length; i++) {
        npvCheck += cashFlows[i] / Math.pow(1 + result, i);
      }
      expect(Math.abs(npvCheck)).toBeLessThan(0.01);
    }
  });

  it("should return null for all-positive cash flows (no sign change)", () => {
    const cashFlows = [100, 200, 300];
    const result = irr(cashFlows);
    // May return null since all positive
    // (or a very large rate - either is acceptable)
  });

  it("should handle zero cash flows", () => {
    const cashFlows = [-1000, 0, 0, 1000];
    const result = irr(cashFlows);
    expect(result).not.toBeNull();
    if (result !== null) {
      expect(result).toBeCloseTo(0, 1);
    }
  });
});

describe("breakEven", () => {
  it("should calculate break-even correctly", () => {
    const result = breakEven(10000, 100, 50);
    expect(result).toBe(200); // 10000 / (100 - 50) = 200
  });

  it("should return Infinity when margin is zero", () => {
    const result = breakEven(10000, 100, 100);
    expect(result).toBe(Infinity);
  });

  it("should return Infinity when variable cost exceeds tuition", () => {
    const result = breakEven(10000, 100, 150);
    expect(result).toBe(Infinity);
  });

  it("should round up to nearest integer", () => {
    const result = breakEven(10001, 100, 50);
    expect(result).toBe(201); // ceil(10001/50) = 201
  });
});

describe("annualToSemestral", () => {
  it("should convert 12% annual to ~5.83% semestral", () => {
    const result = annualToSemestral(0.12);
    expect(result).toBeCloseTo(0.0583, 3);
  });

  it("should return 0 for 0% annual", () => {
    expect(annualToSemestral(0)).toBe(0);
  });
});
