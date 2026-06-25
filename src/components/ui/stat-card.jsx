import { useEffect, useState } from "react";
function useCountUp(target, duration = 800) {
    const [value, setValue] = useState(Math.round(target * 0.8));
    useEffect(() => {
        const from = Math.round(target * 0.8);
        const start = performance.now();
        const tick = (now) => {
            const t = Math.min((now - start) / duration, 1);
            const eased = 1 - (1 - t) ** 3;
            setValue(Math.round(from + eased * (target - from)));
            if (t < 1)
                requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
    }, [target, duration]);
    return value;
}
function Delta({ value }) {
    const positive = value >= 0;
    return (<span className={`text-sm font-medium ${positive ? "text-success" : ""}`} style={positive ? undefined : { color: "#e86830" }}>
			{positive ? "+" : ""}
			{value}%
		</span>);
}
export function StatCard({ label, value, format, subtitle, delta, animate = true, active, onClick, }) {
    const animated = useCountUp(value);
    const display = format
        ? format(animate ? animated : value)
        : (animate ? animated : value).toLocaleString();
    const baseClass = "flex flex-col gap-2 w-full text-left rounded-xl px-6 py-5 border transition-all bg-surface-1 hover:shadow-md";
    const borderClass = active
        ? "border-accent"
        : "border-line hover:border-ink-1/20";
    const content = (<>
			<p className="text-sm text-ink-1/40">{label}</p>
			<div className="flex items-baseline gap-2">
				<p className="text-3xl font-semibold text-ink-1">{display}</p>
				{delta != null && <Delta value={delta}/>}
			</div>
			{subtitle && <p className="text-sm text-ink-1/60">{subtitle}</p>}
		</>);
    if (onClick) {
        return (<button type="button" onClick={onClick} className={`${baseClass} cursor-pointer ${borderClass}`}>
				{content}
			</button>);
    }
    return <div className={`${baseClass} ${borderClass}`}>{content}</div>;
}
export function StatCardSkeleton() {
    return (<div className="flex flex-col gap-2 w-full bg-surface-1 border border-line rounded-xl px-6 py-5">
			<div className="h-[18px] w-32 bg-ink-1/10 rounded animate-pulse"/>
			<div className="flex items-baseline gap-2">
				<div className="h-9 w-20 bg-ink-1/10 rounded animate-pulse"/>
				<div className="h-[18px] w-10 bg-ink-1/10 rounded animate-pulse"/>
			</div>
			<div className="h-[18px] w-40 bg-ink-1/10 rounded animate-pulse"/>
		</div>);
}
