const MONTH_LABELS = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
];
export function computeKpis(cases) {
    if (cases.length === 0) {
        return {
            revenueProtected: 0,
            hoursSaved: 0,
            avgSavedPerCheck: 0,
            hitRate: 0,
        };
    }
    const highRisk = cases.filter((c) => c.score < 40);
    const risky = cases.filter((c) => c.score < 70);
    const revenueProtected = highRisk.reduce((s, c) => s + c.unpaidAmount, 0);
    const hoursSaved = highRisk.reduce((s, c) => s + c.hoursInvested, 0);
    return {
        revenueProtected,
        hoursSaved,
        avgSavedPerCheck: Math.round(revenueProtected / cases.length),
        hitRate: Math.round((risky.length / cases.length) * 100),
    };
}
export function groupByMonth(cases) {
    const map = new Map();
    for (const c of cases) {
        const d = new Date(c.createdAt);
        const key = `${d.getFullYear()}-${d.getMonth()}`;
        const existing = map.get(key) ?? { total: 0, highRisk: 0 };
        map.set(key, {
            total: existing.total + 1,
            highRisk: existing.highRisk + (c.score < 40 ? 1 : 0),
        });
    }
    return Array.from(map.entries())
        .sort(([a], [b]) => a.localeCompare(b))
        .map(([key, val]) => {
        const monthIdx = Number(key.split("-")[1]);
        return { month: MONTH_LABELS[monthIdx], ...val };
    });
}
/** Returns % change (rounded integer) vs previous calendar month, or null if no prior data. */
export function computeKpiDeltas(cases) {
    const now = new Date();
    const thisMonth = now.getMonth();
    const thisYear = now.getFullYear();
    const prevMonth = thisMonth === 0 ? 11 : thisMonth - 1;
    const prevYear = thisMonth === 0 ? thisYear - 1 : thisYear;
    const current = cases.filter((c) => {
        const d = new Date(c.createdAt);
        return d.getMonth() === thisMonth && d.getFullYear() === thisYear;
    });
    const previous = cases.filter((c) => {
        const d = new Date(c.createdAt);
        return d.getMonth() === prevMonth && d.getFullYear() === prevYear;
    });
    if (previous.length === 0)
        return {
            revenueProtected: null,
            hoursSaved: null,
            avgSavedPerCheck: null,
            hitRate: null,
        };
    const curr = computeKpis(current.length > 0 ? current : []);
    const prev = computeKpis(previous);
    const pct = (c, p) => p === 0 ? null : Math.round(((c - p) / p) * 100);
    return {
        revenueProtected: pct(curr.revenueProtected, prev.revenueProtected),
        hoursSaved: pct(curr.hoursSaved, prev.hoursSaved),
        avgSavedPerCheck: pct(curr.avgSavedPerCheck, prev.avgSavedPerCheck),
        hitRate: pct(curr.hitRate, prev.hitRate),
    };
}
export function patternDistribution(cases) {
    if (cases.length === 0)
        return [];
    const counts = new Map();
    for (const c of cases) {
        counts.set(c.pattern, (counts.get(c.pattern) ?? 0) + 1);
    }
    return Array.from(counts.entries())
        .filter(([, count]) => count > 0)
        .map(([pattern, count]) => ({
        pattern,
        count,
        pct: Math.round((count / cases.length) * 100),
    }))
        .sort((a, b) => b.pct - a.pct);
}
