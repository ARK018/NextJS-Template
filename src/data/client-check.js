export function normalizeScore(rawScore) {
    return Math.round((rawScore / 20) * 10) / 10;
}
export function getRiskBand(displayScore) {
    if (displayScore < 2.0)
        return "high";
    if (displayScore < 3.5)
        return "medium";
    return "low";
}
const RISK_LABELS = {
    high: "High Risk",
    medium: "Medium Risk",
    low: "Low Risk",
};
export function getRiskLabel(band) {
    return RISK_LABELS[band];
}
export function zoneColor(displayScore) {
    if (displayScore < 1)
        return "#ef4444";
    if (displayScore < 2)
        return "#f97316";
    if (displayScore < 3)
        return "#eab308";
    if (displayScore < 4)
        return "#22c55e";
    return "#15803d";
}
const PATTERN_WEIGHTS = {
    "serial-non-payer": 1.8,
    "ghosts-after-delivery": 1.4,
    "late-payer": 1.0,
    "price-negotiator": 0.7,
    "scope-creep": 0.5,
    "regular-payer": 0.0,
};
const PATTERN_DESCRIPTIONS = {
    "serial-non-payer": "Consistently refuses payment after service delivery",
    "ghosts-after-delivery": "Goes silent after receiving deliverables",
    "late-payer": "Repeatedly delays payment beyond agreed terms",
    "price-negotiator": "Frequently disputes agreed pricing post-engagement",
    "scope-creep": "Expands scope without agreeing to additional fees",
    "regular-payer": "No negative payment patterns observed",
};
const SERVICE_WEIGHTS = {
    "Corporate Tax": 0.8,
    "Value Added Tax": 0.8,
    "Import Tax": 0.6,
    "Excise Tax": 0.6,
    "Income Tax": 0.4,
    "Sales Tax": 0.4,
    "Property Tax": 0.3,
    "Luxury Tax": 0.3,
};
export function computeRiskFactors(cases) {
    const factors = [];
    // Multiple advisor contacts
    if (cases.length > 1) {
        const contribution = Math.min(Math.round((cases.length - 1) * 0.8 * 10) / 10, 3.2);
        factors.push({
            title: "Multiple Advisor Contacts",
            description: `Approached ${cases.length} advisors with similar inquiries`,
            contribution,
            severity: "high",
        });
    }
    // Payment history
    const totalUnpaid = cases.reduce((s, c) => s + c.unpaidAmount, 0);
    if (totalUnpaid > 0) {
        const contribution = Math.min(Math.round((totalUnpaid / 15000) * 10) / 10, 2.0);
        const unpaidCount = cases.filter((c) => c.unpaidAmount > 0).length;
        factors.push({
            title: "Payment History",
            description: `${unpaidCount} reported non-payment${unpaidCount > 1 ? "s" : ""} totalling €${Math.round(totalUnpaid).toLocaleString("en-US")}`,
            contribution,
            severity: "high",
        });
    }
    // Behaviour pattern (worst seen)
    const worstPattern = cases.reduce((worst, c) => {
        if (!worst || PATTERN_WEIGHTS[c.pattern] > PATTERN_WEIGHTS[worst])
            return c.pattern;
        return worst;
    }, null);
    if (worstPattern && PATTERN_WEIGHTS[worstPattern] > 0) {
        const contribution = PATTERN_WEIGHTS[worstPattern];
        factors.push({
            title: "Behaviour Pattern",
            description: PATTERN_DESCRIPTIONS[worstPattern],
            contribution,
            severity: contribution >= 1.0 ? "high" : "medium",
        });
    }
    // Service type complexity (highest weight seen)
    const highestService = cases.reduce((best, c) => {
        if (!best || SERVICE_WEIGHTS[c.serviceType] > SERVICE_WEIGHTS[best])
            return c.serviceType;
        return best;
    }, null);
    if (highestService && SERVICE_WEIGHTS[highestService] >= 0.4) {
        const contribution = SERVICE_WEIGHTS[highestService];
        factors.push({
            title: "Service Type Complexity",
            description: `${highestService} cases have elevated complexity and dispute risk`,
            contribution,
            severity: contribution >= 0.6 ? "high" : "medium",
        });
    }
    return factors.sort((a, b) => b.contribution - a.contribution);
}
export function getAiRecommendation(band, clientName) {
    if (band === "high")
        return `Request 50% deposit or decline the request from ${clientName}`;
    if (band === "medium")
        return `Proceed with a 30% upfront deposit from ${clientName}`;
    return `Client has a good track record — proceed normally with ${clientName}`;
}
const PATTERN_TIMELINE_DESCRIPTIONS = {
    "serial-non-payer": "Received deliverables, refused payment",
    "ghosts-after-delivery": "No response after deliverables sent",
    "late-payer": "Payment delayed well beyond agreed terms",
    "price-negotiator": "Disputed pricing after engagement",
    "scope-creep": "Expanded scope without agreeing to extra fees",
    "regular-payer": "Engagement completed, paid on time",
};
function buildTimeline(cases) {
    const sorted = [...cases].sort((a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime());
    return sorted.map((c, i) => {
        const city = c.region.split(",")[0].trim();
        const isLast = i === sorted.length - 1;
        const daysDiff = Math.round((Date.now() - new Date(c.createdAt).getTime()) / (1000 * 60 * 60 * 24));
        return {
            date: c.createdAt,
            city,
            advisorName: c.advisorName,
            description: isLast
                ? `Pattern continues - ${daysDiff} day${daysDiff !== 1 ? "s" : ""} since last contact`
                : PATTERN_TIMELINE_DESCRIPTIONS[c.pattern],
            pattern: c.pattern,
            isCurrent: isLast,
        };
    });
}
export function aggregateCases(cases) {
    if (cases.length === 0)
        return null;
    const first = cases[0];
    // Take the lowest (most dangerous) score across all advisor contacts
    const worstRaw = Math.min(...cases.map((c) => c.score));
    const displayScore = normalizeScore(worstRaw);
    const band = getRiskBand(displayScore);
    return {
        clientName: first.clientName,
        email: first.email,
        region: first.region,
        hoursWasted: cases.reduce((s, c) => s + c.hoursInvested, 0),
        unpaid: cases.reduce((s, c) => s + c.unpaidAmount, 0),
        advisors: cases.length,
        displayScore,
        band,
        bandLabel: getRiskLabel(band),
        recommendation: getAiRecommendation(band, first.clientName),
        riskFactors: computeRiskFactors(cases),
        communityNotes: cases
            .filter((c) => c.notes.trim().length > 0)
            .map((c) => ({
            text: c.notes,
            advisorName: c.advisorName,
            advisorAvatar: c.advisorAvatar,
            submittedAt: c.createdAt,
        }))
            .sort((a, b) => new Date(b.submittedAt).getTime() - new Date(a.submittedAt).getTime()),
        timeline: buildTimeline(cases),
    };
}
