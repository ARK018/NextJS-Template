import { getCases } from "./cases";
const STORAGE_KEY = "tax-audit-notes";
const SEEDED_KEY = "tax-audit-notes-seeded-v1";
export function getAuditNotes(email) {
    seedIfNeeded();
    try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (!raw)
            return [];
        const all = JSON.parse(raw);
        return all
            .filter((n) => n.clientEmail.toLowerCase() === email.toLowerCase())
            .sort((a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime());
    }
    catch {
        return [];
    }
}
export function addAuditNote(input) {
    const note = {
        id: crypto.randomUUID(),
        clientEmail: input.clientEmail,
        text: input.text,
        advisorName: input.advisorName,
        advisorAvatar: input.advisorAvatar,
        createdAt: new Date().toISOString(),
        parentId: input.parentId,
        source: "manual",
    };
    const existing = getAllNotes();
    localStorage.setItem(STORAGE_KEY, JSON.stringify([...existing, note]));
    return note;
}
function getAllNotes() {
    try {
        const raw = localStorage.getItem(STORAGE_KEY);
        return raw ? JSON.parse(raw) : [];
    }
    catch {
        return [];
    }
}
function daysAgo(n) {
    return new Date(Date.now() - n * 24 * 60 * 60 * 1000).toISOString();
}
function seedIfNeeded() {
    if (localStorage.getItem(SEEDED_KEY))
        return;
    const cases = getCases();
    const notes = [];
    // Import existing case notes as "case" source entries
    for (const c of cases) {
        if (c.notes.trim().length > 0) {
            notes.push({
                id: crypto.randomUUID(),
                clientEmail: c.email,
                text: c.notes,
                advisorName: c.advisorName,
                advisorAvatar: c.advisorAvatar,
                createdAt: c.createdAt,
                source: "case",
                caseId: c.id,
            });
        }
    }
    // Add manual follow-up notes to create conversation threads for clients with multiple cases
    const emailGroups = new Map();
    for (const c of cases) {
        const key = c.email.toLowerCase();
        if (!emailGroups.has(key))
            emailGroups.set(key, []);
        emailGroups.get(key).push(c);
    }
    for (const [email, group] of emailGroups) {
        if (group.length < 2)
            continue;
        // Add back-and-forth advisor conversation threads
        const sorted = [...group].sort((a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime());
        const firstAdvisor = sorted[0];
        const secondAdvisor = sorted[1];
        // First advisor follows up after seeing second advisor's case
        notes.push({
            id: crypto.randomUUID(),
            clientEmail: email,
            text: `I can confirm this pattern. Same experience on my end — after the initial engagement everything seemed fine, then payment became impossible to collect. Would recommend other advisors request upfront deposits.`,
            advisorName: firstAdvisor.advisorName,
            advisorAvatar: firstAdvisor.advisorAvatar,
            createdAt: daysAgo(Math.max(1, Math.floor((Date.now() - new Date(secondAdvisor.createdAt).getTime()) /
                (1000 * 60 * 60 * 24) -
                10))),
            source: "manual",
        });
        // Second advisor responds
        notes.push({
            id: crypto.randomUUID(),
            clientEmail: email,
            text: `Agreed. I've since started requiring a 50% deposit for any engagement over 10 hours. Learned the hard way with this client.`,
            advisorName: secondAdvisor.advisorName,
            advisorAvatar: secondAdvisor.advisorAvatar,
            createdAt: daysAgo(Math.max(1, Math.floor((Date.now() - new Date(secondAdvisor.createdAt).getTime()) /
                (1000 * 60 * 60 * 24) -
                7))),
            source: "manual",
        });
        // If 3+ advisors, add a third voice
        if (sorted.length >= 3) {
            const thirdAdvisor = sorted[2];
            notes.push({
                id: crypto.randomUUID(),
                clientEmail: email,
                text: `Just adding my experience — this client also tried to renegotiate my fee after I delivered the work. The pattern is very consistent across all of us.`,
                advisorName: thirdAdvisor.advisorName,
                advisorAvatar: thirdAdvisor.advisorAvatar,
                createdAt: daysAgo(Math.max(1, Math.floor((Date.now() - new Date(thirdAdvisor.createdAt).getTime()) /
                    (1000 * 60 * 60 * 24) -
                    3))),
                source: "manual",
            });
        }
    }
    localStorage.setItem(STORAGE_KEY, JSON.stringify(notes));
    localStorage.setItem(SEEDED_KEY, "true");
}
