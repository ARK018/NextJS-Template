import { useState } from "react";
const STORAGE_KEY = "tax-check-settings";
const DEFAULTS = {
    riskThreshold: 60,
    autoFlagRepeatClients: true,
    notifications: {
        alerts: true,
        highRisk: true,
        weeklyDigest: true,
        networkActivity: false,
    },
    watchlistPatterns: [
        "serial-non-payer",
        "ghosts-after-delivery",
        "consultation-shopping",
    ],
    autoWatchClients: true,
    networkVisibility: {
        showInDirectory: true,
        displaySpecialty: true,
        displayRegion: true,
    },
    connectedIntegrations: [],
};
function loadSettings() {
    try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (!raw)
            return DEFAULTS;
        return { ...DEFAULTS, ...JSON.parse(raw) };
    }
    catch {
        return DEFAULTS;
    }
}
function saveSettings(s) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(s));
}
export function useSettings() {
    const [settings, setSettings] = useState(loadSettings);
    function updateSettings(patch) {
        setSettings((prev) => {
            const next = { ...prev, ...patch };
            saveSettings(next);
            return next;
        });
    }
    return [settings, updateSettings];
}
