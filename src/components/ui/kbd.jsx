const isMac = typeof navigator !== "undefined" &&
    /mac|iphone|ipad/i.test(navigator.userAgent);
export function Kbd({ className = "", ...props }) {
    return (<kbd className={`inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded border border-ink-1/10 bg-white/60 text-[11px] font-medium text-ink-3 leading-none select-none ${className}`} {...props}/>);
}
export function KbdShortcut({ shortcut, className = "", }) {
    const parts = shortcut.split("+").map((p) => p.trim());
    const mapped = parts.map((part) => {
        const lower = part.toLowerCase();
        if (lower === "mod" || lower === "cmd" || lower === "ctrl")
            return isMac ? "⌘" : "Ctrl";
        if (lower === "shift")
            return isMac ? "⇧" : "Shift";
        if (lower === "alt" || lower === "option")
            return isMac ? "⌥" : "Alt";
        return part.toUpperCase();
    });
    return (<Kbd className={className}>
			{mapped.map((key, i) => (<span key={`${key}-${i}`}>{key}</span>))}
		</Kbd>);
}
