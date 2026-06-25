const STORAGE_KEY = "tax-client-shares";
const SEEDED_KEY = "tax-client-shares-seeded-v1";
function getAllShares() {
    try {
        const raw = localStorage.getItem(STORAGE_KEY);
        return raw ? JSON.parse(raw) : [];
    }
    catch {
        return [];
    }
}
export function getClientShares() {
    seedIfNeeded();
    return getAllShares().sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
}
export function addClientShare(input) {
    const share = {
        id: crypto.randomUUID(),
        ...input,
        status: "pending",
        createdAt: new Date().toISOString(),
    };
    const existing = getAllShares();
    localStorage.setItem(STORAGE_KEY, JSON.stringify([...existing, share]));
    return share;
}
export function updateShareStatus(id, status) {
    const shares = getAllShares();
    const idx = shares.findIndex((s) => s.id === id);
    if (idx !== -1) {
        shares[idx].status = status;
        localStorage.setItem(STORAGE_KEY, JSON.stringify(shares));
    }
}
function daysAgo(n) {
    return new Date(Date.now() - n * 24 * 60 * 60 * 1000).toISOString();
}
function seedIfNeeded() {
    if (localStorage.getItem(SEEDED_KEY))
        return;
    const seeds = [
        {
            id: crypto.randomUUID(),
            clientEmail: "sarah@apple.com",
            clientName: "Sarah Taylor",
            fromAdvisorId: "1",
            fromAdvisorName: "Dr. Thomas Muller",
            toAdvisorId: "2",
            toAdvisorName: "Lisa Schmidt",
            commissionPercent: 10,
            status: "accepted",
            createdAt: daysAgo(45),
            note: "Client needs corporate tax restructuring — Lisa has more expertise here.",
        },
        {
            id: crypto.randomUUID(),
            clientEmail: "markus@google.com",
            clientName: "Markus Schroder",
            fromAdvisorId: "3",
            fromAdvisorName: "Markus Weber",
            toAdvisorId: "4",
            toAdvisorName: "Anna Fischer",
            commissionPercent: 5,
            status: "accepted",
            createdAt: daysAgo(30),
            note: "VAT compliance case — Anna specializes in this.",
        },
        {
            id: crypto.randomUUID(),
            clientEmail: "oliver@spotify.com",
            clientName: "Oliver Hartmann",
            fromAdvisorId: "2",
            fromAdvisorName: "Lisa Schmidt",
            toAdvisorId: "6",
            toAdvisorName: "Katrin Hoffmann",
            commissionPercent: 15,
            status: "pending",
            createdAt: daysAgo(5),
            note: "Client wants excise tax advice — referring to Katrin.",
        },
        {
            id: crypto.randomUUID(),
            clientEmail: "andrea@oracle.com",
            clientName: "Andrea Fiedler",
            fromAdvisorId: "4",
            fromAdvisorName: "Anna Fischer",
            toAdvisorId: "5",
            toAdvisorName: "Stefan Braun",
            commissionPercent: 10,
            status: "declined",
            createdAt: daysAgo(20),
            note: "Property tax case in Stuttgart region.",
        },
        {
            id: crypto.randomUUID(),
            clientEmail: "christina@amazon.com",
            clientName: "Christina Wendt",
            fromAdvisorId: "6",
            fromAdvisorName: "Katrin Hoffmann",
            toAdvisorId: "1",
            toAdvisorName: "Dr. Thomas Muller",
            commissionPercent: 10,
            status: "pending",
            createdAt: daysAgo(2),
        },
    ];
    localStorage.setItem(STORAGE_KEY, JSON.stringify(seeds));
    localStorage.setItem(SEEDED_KEY, "true");
}
