import { beforeEach, describe, expect, it } from "vitest";
import { addCase, calculateScore, getCases } from "./cases";
describe("calculateScore", () => {
    it("serial-non-payer with €0 unpaid = 15 (base)", () => {
        expect(calculateScore("serial-non-payer", 0)).toBe(15);
    });
    it("serial-non-payer with €50000 unpaid = 1 (base minus max penalty, floored at 1)", () => {
        expect(calculateScore("serial-non-payer", 50000)).toBe(1);
    });
    it("regular-payer with €0 unpaid = 85 (base)", () => {
        expect(calculateScore("regular-payer", 0)).toBe(85);
    });
    it("score is floored at 1", () => {
        expect(calculateScore("serial-non-payer", 1_000_000)).toBe(1);
    });
});
describe("getCases / addCase", () => {
    beforeEach(() => {
        localStorage.clear();
    });
    it("getCases returns empty array when no data", () => {
        expect(getCases()).toEqual([]);
    });
    it("addCase persists and getCases retrieves it", () => {
        addCase({
            clientName: "Sarah Taylor",
            email: "sarah@apple.com",
            region: "Munich, Germany",
            serviceType: "Income Tax",
            pattern: "serial-non-payer",
            unpaidAmount: 24960,
            hoursInvested: 48,
            notes: "",
        });
        const cases = getCases();
        expect(cases).toHaveLength(1);
        expect(cases[0].email).toBe("sarah@apple.com");
        expect(cases[0].score).toBeGreaterThan(0);
        expect(cases[0].id).toBeTruthy();
        expect(cases[0].createdAt).toBeTruthy();
    });
});
