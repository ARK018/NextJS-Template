import { useState } from "react";
const RECENTS_KEY = "client-check-recents";
const MAX_RECENTS = 3;
function loadRecents() {
    try {
        const raw = localStorage.getItem(RECENTS_KEY);
        return raw ? JSON.parse(raw) : [];
    }
    catch {
        return [];
    }
}
export function useRecentSearches() {
    const [recents, setRecents] = useState(loadRecents);
    function addRecent(email) {
        setRecents((prev) => {
            const filtered = prev.filter((e) => e !== email);
            const next = [email, ...filtered].slice(0, MAX_RECENTS);
            localStorage.setItem(RECENTS_KEY, JSON.stringify(next));
            return next;
        });
    }
    function removeRecent(email) {
        setRecents((prev) => {
            const next = prev.filter((e) => e !== email);
            localStorage.setItem(RECENTS_KEY, JSON.stringify(next));
            return next;
        });
    }
    return { recents, addRecent, removeRecent };
}
