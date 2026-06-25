import { Badge } from "#/components/ui/badge";
const PATTERN_LABELS = {
    "serial-non-payer": "Serial Non-payer",
    "ghosts-after-delivery": "Ghosts after delivery",
    "price-negotiator": "Price negotiator",
    "scope-creep": "Scope creep",
    "late-payer": "Late payer",
    "regular-payer": "Regular Payer",
};
const PATTERN_STYLES = {
    "serial-non-payer": { bg: "#1e4d8c30", text: "#1e4d8c" },
    "late-payer": { bg: "#6aabdd40", text: "#1a5a8a" },
    "ghosts-after-delivery": { bg: "#e8683025", text: "#b84a15" },
    "price-negotiator": { bg: "#efc94c35", text: "#8a6e10" },
    "scope-creep": { bg: "#e8683030", text: "#b84a15" },
    "regular-payer": { bg: "#6aabdd25", text: "#1a5a8a" },
};
export function PatternBadge({ pattern }) {
    const s = PATTERN_STYLES[pattern];
    return (<Badge variant="outline" className="font-medium rounded-full px-3 border-0" style={{ backgroundColor: s.bg, color: s.text }}>
			{PATTERN_LABELS[pattern]}
		</Badge>);
}
