const STORAGE_KEY = "tax-network-messages";
const SEEDED_KEY = "tax-network-messages-seeded-v1";
function getAllMessages() {
    try {
        const raw = localStorage.getItem(STORAGE_KEY);
        return raw ? JSON.parse(raw) : [];
    }
    catch {
        return [];
    }
}
export function getConversations(advisorId) {
    seedIfNeeded();
    const all = getAllMessages();
    const relevant = all.filter((m) => m.fromAdvisorId === advisorId || m.toAdvisorId === advisorId);
    const convMap = new Map();
    for (const m of relevant) {
        const otherId = m.fromAdvisorId === advisorId ? m.toAdvisorId : m.fromAdvisorId;
        if (!convMap.has(otherId))
            convMap.set(otherId, []);
        convMap.get(otherId).push(m);
    }
    const conversations = [];
    for (const [otherId, messages] of convMap) {
        const sorted = messages.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
        const latest = sorted[0];
        const otherName = latest.fromAdvisorId === otherId
            ? latest.fromAdvisorName
            : latest.toAdvisorName;
        const unreadCount = sorted.filter((m) => m.toAdvisorId === advisorId && !m.read).length;
        conversations.push({
            advisorId: otherId,
            advisorName: otherName,
            lastMessage: latest.text,
            lastMessageAt: latest.createdAt,
            unreadCount,
        });
    }
    return conversations.sort((a, b) => new Date(b.lastMessageAt).getTime() -
        new Date(a.lastMessageAt).getTime());
}
export function getMessages(advisorId, otherAdvisorId) {
    seedIfNeeded();
    const all = getAllMessages();
    return all
        .filter((m) => (m.fromAdvisorId === advisorId &&
        m.toAdvisorId === otherAdvisorId) ||
        (m.fromAdvisorId === otherAdvisorId &&
            m.toAdvisorId === advisorId))
        .sort((a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime());
}
export function sendMessage(input) {
    const msg = {
        id: crypto.randomUUID(),
        ...input,
        createdAt: new Date().toISOString(),
        read: false,
    };
    const existing = getAllMessages();
    localStorage.setItem(STORAGE_KEY, JSON.stringify([...existing, msg]));
    return msg;
}
export function markAsRead(advisorId, otherAdvisorId) {
    const all = getAllMessages();
    let changed = false;
    for (const m of all) {
        if (m.fromAdvisorId === otherAdvisorId &&
            m.toAdvisorId === advisorId &&
            !m.read) {
            m.read = true;
            changed = true;
        }
    }
    if (changed) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(all));
    }
}
function daysAgo(n) {
    return new Date(Date.now() - n * 24 * 60 * 60 * 1000).toISOString();
}
function hoursAgo(n) {
    return new Date(Date.now() - n * 60 * 60 * 1000).toISOString();
}
function seedIfNeeded() {
    if (localStorage.getItem(SEEDED_KEY))
        return;
    const seeds = [
        // Conversation: Thomas (1) <-> Lisa (2)
        {
            id: crypto.randomUUID(),
            fromAdvisorId: "1",
            fromAdvisorName: "Dr. Thomas Muller",
            toAdvisorId: "2",
            toAdvisorName: "Lisa Schmidt",
            text: "Hi Lisa, have you had any experience with Sarah Taylor from Apple? She just reached out to me for corporate tax advice.",
            createdAt: daysAgo(10),
            read: true,
        },
        {
            id: crypto.randomUUID(),
            fromAdvisorId: "2",
            fromAdvisorName: "Lisa Schmidt",
            toAdvisorId: "1",
            toAdvisorName: "Dr. Thomas Muller",
            text: "Yes, Thomas. She contacted me last year. Be very careful — she has a pattern of not paying after delivery. I'd recommend getting at least 50% upfront.",
            createdAt: daysAgo(10) + "1",
            read: true,
        },
        {
            id: crypto.randomUUID(),
            fromAdvisorId: "1",
            fromAdvisorName: "Dr. Thomas Muller",
            toAdvisorId: "2",
            toAdvisorName: "Lisa Schmidt",
            text: "Thanks for the heads up. I'll definitely require a deposit. Did she ghost you as well?",
            createdAt: daysAgo(9),
            read: true,
        },
        {
            id: crypto.randomUUID(),
            fromAdvisorId: "2",
            fromAdvisorName: "Lisa Schmidt",
            toAdvisorId: "1",
            toAdvisorName: "Dr. Thomas Muller",
            text: "Exactly. Complete silence after I delivered the analysis. Three follow-up emails ignored.",
            createdAt: daysAgo(9) + "1",
            read: true,
        },
        // Conversation: Thomas (1) <-> Markus (3)
        {
            id: crypto.randomUUID(),
            fromAdvisorId: "3",
            fromAdvisorName: "Markus Weber",
            toAdvisorId: "1",
            toAdvisorName: "Dr. Thomas Muller",
            text: "Thomas, do you handle cross-border VAT cases? I have a client who needs help with EU compliance and my expertise is mainly domestic income tax.",
            createdAt: daysAgo(3),
            read: true,
        },
        {
            id: crypto.randomUUID(),
            fromAdvisorId: "1",
            fromAdvisorName: "Dr. Thomas Muller",
            toAdvisorId: "3",
            toAdvisorName: "Markus Weber",
            text: "Yes, that's my specialty. Happy to take a look — we could set up a referral commission if you'd like.",
            createdAt: daysAgo(2),
            read: true,
        },
        {
            id: crypto.randomUUID(),
            fromAdvisorId: "3",
            fromAdvisorName: "Markus Weber",
            toAdvisorId: "1",
            toAdvisorName: "Dr. Thomas Muller",
            text: "That sounds great. Let me share the client details through the platform. Would 10% work?",
            createdAt: hoursAgo(5),
            read: false,
        },
        // Conversation: Anna (4) <-> Katrin (6)
        {
            id: crypto.randomUUID(),
            fromAdvisorId: "4",
            fromAdvisorName: "Anna Fischer",
            toAdvisorId: "6",
            toAdvisorName: "Katrin Hoffmann",
            text: "Katrin, I noticed you handle excise tax cases. I have a question about the latest regulatory changes — do you have time for a quick chat?",
            createdAt: daysAgo(7),
            read: true,
        },
        {
            id: crypto.randomUUID(),
            fromAdvisorId: "6",
            fromAdvisorName: "Katrin Hoffmann",
            toAdvisorId: "4",
            toAdvisorName: "Anna Fischer",
            text: "Sure Anna! The new regulations are quite complex. Happy to share my notes. When works for you?",
            createdAt: daysAgo(6),
            read: true,
        },
    ];
    localStorage.setItem(STORAGE_KEY, JSON.stringify(seeds));
    localStorage.setItem(SEEDED_KEY, "true");
}
