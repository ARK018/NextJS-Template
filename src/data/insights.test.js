import { describe, expect, it } from "vitest";
import { computeKpis, groupByMonth, patternDistribution } from "./insights";
const HIGH_RISK_CASE = {
    id: "1",
    clientName: "A",
    email: "a@a.com",
    region: "Berlin",
    serviceType: "Income Tax",
    pattern: "serial-non-payer",
    unpaidAmount: 10000,
    hoursInvested: 20,
    notes: "",
    score: 15, // raw score < 40 → high risk
    createdAt: "2026-02-01T00:00:00.000Z",
};
const LOW_RISK_CASE = {
    id: "2",
    clientName: "B",
    email: "b@b.com",
    region: "Munich",
    serviceType: "Sales Tax",
    pattern: "regular-payer",
    unpaidAmount: 0,
    hoursInvested: 5,
    notes: "",
    score: 85, // raw score >= 70 → low risk
    createdAt: "2026-03-01T00:00:00.000Z",
};
describe("computeKpis", () => {
    it("returns zeros for empty cases", () => {
        const kpis = computeKpis([]);
        expect(kpis.revenueProtected).toBe(0);
        expect(kpis.hoursSaved).toBe(0);
        expect(kpis.avgSavedPerCheck).toBe(0);
        expect(kpis.hitRate).toBe(0);
    });
    it("sums unpaid and hours for high-risk cases only", () => {
        const kpis = computeKpis([HIGH_RISK_CASE, LOW_RISK_CASE]);
        expect(kpis.revenueProtected).toBe(10000);
        expect(kpis.hoursSaved).toBe(20);
    });
    it("avgSavedPerCheck = revenueProtected / total cases", () => {
        const kpis = computeKpis([HIGH_RISK_CASE, LOW_RISK_CASE]);
        expect(kpis.avgSavedPerCheck).toBe(5000); // 10000 / 2
    });
    it("hitRate = risky cases / total as 0-100 integer", () => {
        const kpis = computeKpis([HIGH_RISK_CASE, LOW_RISK_CASE]);
        // HIGH_RISK score=15 < 70, LOW_RISK score=85 >= 70
        expect(kpis.hitRate).toBe(50);
    });
});
describe("groupByMonth", () => {
    it("returns entry per month with total and highRisk counts", () => {
        const groups = groupByMonth([HIGH_RISK_CASE, LOW_RISK_CASE]);
        expect(groups).toHaveLength(2);
        const feb = groups.find((g) => g.month === "Feb");
        const mar = groups.find((g) => g.month === "Mar");
        expect(feb?.total).toBe(1);
        expect(feb?.highRisk).toBe(1);
        expect(mar?.total).toBe(1);
        expect(mar?.highRisk).toBe(0);
    });
});
describe("patternDistribution", () => {
    it("returns each pattern as percentage of total", () => {
        const dist = patternDistribution([HIGH_RISK_CASE, LOW_RISK_CASE]);
        const nonPayer = dist.find((d) => d.pattern === "serial-non-payer");
        const regular = dist.find((d) => d.pattern === "regular-payer");
        expect(nonPayer?.pct).toBe(50);
        expect(regular?.pct).toBe(50);
    });
    it("excludes patterns with 0 cases", () => {
        const dist = patternDistribution([HIGH_RISK_CASE]);
        expect(dist.every((d) => d.count > 0)).toBe(true);
    });
});
