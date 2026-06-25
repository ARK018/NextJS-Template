import { describe, expect, it } from "vitest";
import { aggregateCases, computeRiskFactors, getAiRecommendation, getRiskBand, getRiskLabel, normalizeScore, } from "./client-check";
const makeCase = (overrides = {}) => ({
    id: "1",
    clientName: "Sarah Taylor",
    email: "sarah@test.com",
    region: "Munich, Germany",
    serviceType: "Income Tax",
    pattern: "serial-non-payer",
    unpaidAmount: 0,
    hoursInvested: 10,
    notes: "",
    score: 70,
    createdAt: new Date().toISOString(),
    ...overrides,
});
describe("normalizeScore", () => {
    it("maps 0 → 0.0", () => expect(normalizeScore(0)).toBe(0));
    it("maps 100 → 5.0", () => expect(normalizeScore(100)).toBe(5));
    it("maps 80 → 4.0", () => expect(normalizeScore(80)).toBe(4));
    it("rounds to 1 decimal", () => expect(normalizeScore(85)).toBe(4.3));
});
describe("getRiskBand", () => {
    it("< 2.0 is high", () => expect(getRiskBand(1.9)).toBe("high"));
    it("2.0–3.4 is medium", () => expect(getRiskBand(2.5)).toBe("medium"));
    it("≥ 3.5 is low", () => expect(getRiskBand(3.5)).toBe("low"));
});
describe("getRiskLabel", () => {
    it("high → High Risk", () => expect(getRiskLabel("high")).toBe("High Risk"));
    it("medium → Medium Risk", () => expect(getRiskLabel("medium")).toBe("Medium Risk"));
    it("low → Low Risk", () => expect(getRiskLabel("low")).toBe("Low Risk"));
});
describe("computeRiskFactors", () => {
    it("no multiple-advisor factor for single case", () => {
        const factors = computeRiskFactors([makeCase()]);
        expect(factors.find((f) => f.title === "Multiple Advisor Contacts")).toBeUndefined();
    });
    it("adds multiple-advisor factor for 3 cases", () => {
        const factors = computeRiskFactors([
            makeCase(),
            makeCase({ id: "2" }),
            makeCase({ id: "3" }),
        ]);
        const f = factors.find((f) => f.title === "Multiple Advisor Contacts");
        expect(f).toBeDefined();
        expect(f?.contribution).toBe(1.6);
    });
    it("caps multiple-advisor contribution at 3.2", () => {
        const cases = Array.from({ length: 10 }, (_, i) => makeCase({ id: String(i) }));
        const f = computeRiskFactors(cases).find((f) => f.title === "Multiple Advisor Contacts");
        expect(f?.contribution).toBe(3.2);
    });
    it("adds payment history factor when unpaid > 0", () => {
        const factors = computeRiskFactors([makeCase({ unpaidAmount: 15000 })]);
        expect(factors.find((f) => f.title === "Payment History")).toBeDefined();
    });
    it("no payment history factor when all unpaid = 0", () => {
        const factors = computeRiskFactors([makeCase({ unpaidAmount: 0 })]);
        expect(factors.find((f) => f.title === "Payment History")).toBeUndefined();
    });
    it("factors are sorted by contribution descending", () => {
        const cases = [
            makeCase({ unpaidAmount: 30000 }),
            makeCase({ id: "2", unpaidAmount: 0 }),
        ];
        const factors = computeRiskFactors(cases);
        for (let i = 1; i < factors.length; i++) {
            expect(factors[i - 1].contribution).toBeGreaterThanOrEqual(factors[i].contribution);
        }
    });
});
describe("getAiRecommendation", () => {
    it("high risk → request deposit or decline", () => {
        expect(getAiRecommendation("high", "Sarah")).toContain("50% deposit");
    });
    it("medium risk → 30% deposit", () => {
        expect(getAiRecommendation("medium", "Sarah")).toContain("30%");
    });
    it("low risk → proceed normally", () => {
        expect(getAiRecommendation("low", "Sarah")).toContain("proceed normally");
    });
});
describe("aggregateCases", () => {
    it("returns null for empty array", () => {
        expect(aggregateCases([])).toBeNull();
    });
    it("sums hours and unpaid across cases", () => {
        const result = aggregateCases([
            makeCase({ hoursInvested: 10, unpaidAmount: 1000 }),
            makeCase({ id: "2", hoursInvested: 20, unpaidAmount: 2000 }),
        ]);
        expect(result?.hoursWasted).toBe(30);
        expect(result?.unpaid).toBe(3000);
        expect(result?.advisors).toBe(2);
    });
    it("uses min (worst) score for displayScore", () => {
        const result = aggregateCases([
            makeCase({ score: 40 }),
            makeCase({ id: "2", score: 80 }),
        ]);
        expect(result?.displayScore).toBe(normalizeScore(40));
    });
});
