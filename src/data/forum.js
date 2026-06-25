export const FORUM_TAGS = [
    "Income Tax",
    "Corporate Tax",
    "VAT",
    "Property Tax",
    "Cross-border",
    "Compliance",
    "Audit",
    "Client Management",
    "Best Practices",
    "Regulatory Updates",
];
const STORAGE_KEY = "tax-forum-posts";
const SEEDED_KEY = "tax-forum-posts-seeded-v1";
function getAllPosts() {
    try {
        const raw = localStorage.getItem(STORAGE_KEY);
        return raw ? JSON.parse(raw) : [];
    }
    catch {
        return [];
    }
}
export function getForumPosts(filters) {
    seedIfNeeded();
    let posts = getAllPosts().sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    if (filters?.tag) {
        posts = posts.filter((p) => p.tags.some((t) => t.toLowerCase() === filters.tag.toLowerCase()));
    }
    if (filters?.search) {
        const q = filters.search.toLowerCase();
        posts = posts.filter((p) => p.title.toLowerCase().includes(q) ||
            p.content.toLowerCase().includes(q) ||
            p.tags.some((t) => t.toLowerCase().includes(q)));
    }
    return posts;
}
export function addForumPost(input) {
    const post = {
        id: crypto.randomUUID(),
        ...input,
        createdAt: new Date().toISOString(),
        replies: [],
    };
    const existing = getAllPosts();
    localStorage.setItem(STORAGE_KEY, JSON.stringify([post, ...existing]));
    return post;
}
export function addReply(input) {
    const reply = {
        id: crypto.randomUUID(),
        advisorId: input.advisorId,
        advisorName: input.advisorName,
        advisorAvatar: input.advisorAvatar,
        text: input.text,
        createdAt: new Date().toISOString(),
    };
    const posts = getAllPosts();
    const idx = posts.findIndex((p) => p.id === input.postId);
    if (idx !== -1) {
        posts[idx].replies.push(reply);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(posts));
    }
    return reply;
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
            advisorId: "1",
            advisorName: "Dr. Thomas Muller",
            advisorAvatar: "",
            title: "Best practices for cross-border VAT compliance in 2026",
            content: "With the new EU VAT regulations coming into effect, I wanted to share some strategies I've found effective for clients with operations across multiple EU member states. The key changes include the new reporting thresholds and the digital reporting requirements. Has anyone else started adapting their workflows?",
            tags: ["VAT", "Cross-border", "Compliance"],
            createdAt: daysAgo(14),
            replies: [
                {
                    id: crypto.randomUUID(),
                    advisorId: "4",
                    advisorName: "Anna Fischer",
                    advisorAvatar: "",
                    text: "Great overview, Thomas. We've been using the new OSS portal for clients — it simplifies the reporting significantly for B2C transactions.",
                    createdAt: daysAgo(13),
                },
                {
                    id: crypto.randomUUID(),
                    advisorId: "7",
                    advisorName: "Felix Krause",
                    advisorAvatar: "",
                    text: "The digital reporting requirements are quite challenging for smaller clients. I've been recommending cloud-based tools that auto-generate the XML files. Happy to share my list.",
                    createdAt: daysAgo(12),
                },
            ],
        },
        {
            id: crypto.randomUUID(),
            advisorId: "2",
            advisorName: "Lisa Schmidt",
            advisorAvatar: "",
            title: "How do you handle clients who consistently delay payments?",
            content: "I've been dealing with a pattern where certain clients always pay 30-60 days late despite clear terms. Before I start declining new work, I wanted to hear what approaches others have tried. Deposits? Penalty clauses? I'd appreciate any real-world experience.",
            tags: ["Client Management", "Best Practices"],
            createdAt: daysAgo(10),
            replies: [
                {
                    id: crypto.randomUUID(),
                    advisorId: "3",
                    advisorName: "Markus Weber",
                    advisorAvatar: "",
                    text: "I've switched to requiring 50% upfront for any engagement over 20 hours. It filters out the problematic clients and the good ones understand.",
                    createdAt: daysAgo(9),
                },
                {
                    id: crypto.randomUUID(),
                    advisorId: "6",
                    advisorName: "Katrin Hoffmann",
                    advisorAvatar: "",
                    text: "For repeat offenders, I include a late payment fee of 2% per month in my contracts. Most clients adjust their behavior after the first penalty.",
                    createdAt: daysAgo(8),
                },
                {
                    id: crypto.randomUUID(),
                    advisorId: "1",
                    advisorName: "Dr. Thomas Muller",
                    advisorAvatar: "",
                    text: "Using the Cyra Labs platform to check client history before taking them on has been a game changer. Saves a lot of headache upfront.",
                    createdAt: daysAgo(7),
                },
            ],
        },
        {
            id: crypto.randomUUID(),
            advisorId: "3",
            advisorName: "Markus Weber",
            advisorAvatar: "",
            title: "New income tax thresholds for 2026 — key changes",
            content: "The Bundesministerium der Finanzen has published the updated income tax brackets for 2026. The basic allowance has increased to 11,784 EUR, and the top rate threshold has been adjusted. I've prepared a comparison table for my clients — happy to share the template if anyone is interested.",
            tags: ["Income Tax", "Regulatory Updates"],
            createdAt: daysAgo(7),
            replies: [
                {
                    id: crypto.randomUUID(),
                    advisorId: "9",
                    advisorName: "Hans-Jurgen Wolf",
                    advisorAvatar: "",
                    text: "Would love to see that template, Markus. The bracket changes will affect a significant portion of my client base.",
                    createdAt: daysAgo(6),
                },
            ],
        },
        {
            id: crypto.randomUUID(),
            advisorId: "6",
            advisorName: "Katrin Hoffmann",
            advisorAvatar: "",
            title: "Excise tax audit preparation checklist",
            content: "After going through several excise tax audits this year, I've compiled a comprehensive preparation checklist. Key areas the auditors focus on: inventory records, production logs, duty deferment documentation, and cross-reference with customs declarations. Would love to hear if others have additional items to add.",
            tags: ["Excise Tax", "Audit", "Best Practices"],
            createdAt: daysAgo(5),
            replies: [],
        },
        {
            id: crypto.randomUUID(),
            advisorId: "4",
            advisorName: "Anna Fischer",
            advisorAvatar: "",
            title: "Tips for managing scope creep with corporate clients",
            content: 'Corporate clients often start with a defined scope but gradually expand their requests. I have started using a detailed engagement letter with explicit change request procedures. Any additional strategies that have worked for you?',
            tags: ["Corporate Tax", "Client Management"],
            createdAt: daysAgo(3),
            replies: [
                {
                    id: crypto.randomUUID(),
                    advisorId: "2",
                    advisorName: "Lisa Schmidt",
                    advisorAvatar: "",
                    text: "I send a brief email each time scope changes, estimating additional hours and getting written approval. It creates a paper trail that makes billing adjustments easier.",
                    createdAt: daysAgo(2),
                },
            ],
        },
        {
            id: crypto.randomUUID(),
            advisorId: "5",
            advisorName: "Stefan Braun",
            advisorAvatar: "",
            title: "Property tax reassessment wave in Baden-Wurttemberg",
            content: "Many of my Stuttgart-based clients are receiving reassessment notices. The new property values are significantly higher in some districts. Is anyone else seeing this pattern? Any strategies for successful appeals?",
            tags: ["Property Tax", "Regulatory Updates"],
            createdAt: daysAgo(1),
            replies: [],
        },
    ];
    localStorage.setItem(STORAGE_KEY, JSON.stringify(seeds));
    localStorage.setItem(SEEDED_KEY, "true");
}
