import { useMemo, useState } from "react";
import { IconCheckCircle, IconExclamation, IconGhost, IconPriceTag, IconScopeCreep, } from "#/components/Icons";
import { Switch } from "#/components/ui/switch";
import { useCases } from "#/hooks/useCases";

const ICON_COLOR = {
    high: "#ef4444",
    update: "#f97316",
    info: "#22c55e",
};

const PATTERN_ICON = {
    "serial-non-payer": IconExclamation,
    "late-payer": IconExclamation,
    "ghosts-after-delivery": IconGhost,
    "price-negotiator": IconPriceTag,
    "scope-creep": IconScopeCreep,
    "regular-payer": IconCheckCircle,
};

function generateAlert(c) {
    const category = c.score < 40 ? "high" : c.score < 70 ? "update" : "info";
    const city = c.region.split(",")[0];
    const amt = `€${c.unpaidAmount.toLocaleString()}`;
    const templates = {
        "serial-non-payer": {
            title: "New non-payment report",
            description: `A verified advisor in ${city} reported ${amt} in unpaid work from ${c.email}. Pattern: Serial non-payment.`,
        },
        "ghosts-after-delivery": {
            title: "Repeat client detected",
            description: `${c.email} has been flagged by advisors in ${city} since your last check. Client went silent after ${c.hoursInvested}h of delivered work.`,
        },
        "late-payer": {
            title: "Late payment warning",
            description: `${c.clientName} (${c.email}) has ${amt} overdue. Recurring late-payment behaviour flagged across ${c.hoursInvested} hours of work.`,
        },
        "price-negotiator": {
            title: "Client risk score changed",
            description: `${c.email} risk profile updated based on community reports from ${city}. New pattern detected: Price renegotiation after quote acceptance.`,
        },
        "scope-creep": {
            title: "Community note added",
            description: `An advisor in ${city} flagged ${c.email} for scope expansion without authorisation. ${c.hoursInvested} hours invested with ${c.unpaidAmount > 0 ? `${amt} unpaid` : "no outstanding balance"}.`,
        },
        "regular-payer": {
            title: "Client verified",
            description: `${c.clientName} (${c.email}) has been confirmed as a reliable payer by advisors in ${city}. No risk flags raised.`,
        },
    };
    const { title, description } = templates[c.pattern];
    return {
        id: c.id,
        title,
        description,
        category,
        pattern: c.pattern,
        createdAt: c.createdAt,
    };
}

function formatTimeAgo(dateStr) {
    const diff = Math.floor((Date.now() - new Date(dateStr).getTime()) / 1000);
    if (diff < 60)
        return "just now";
    if (diff < 3600)
        return `${Math.floor(diff / 60)} minutes ago`;
    if (diff < 86400)
        return `${Math.floor(diff / 3600)} hours ago`;
    const days = Math.floor(diff / 86400);
    if (days === 1)
        return "1 day ago";
    if (days < 7)
        return `${days} days ago`;
    const weeks = Math.floor(days / 7);
    if (weeks === 1)
        return "1 week ago";
    if (weeks < 5)
        return `${weeks} weeks ago`;
    return `${Math.floor(days / 30)} months ago`;
}

function FilterItem({ label, count, active, loading, onClick, }) {
    return (<button type="button" onClick={onClick} className={`cursor-pointer w-full flex items-center justify-between px-3 py-2 rounded-lg text-sm transition-colors ${active
            ? "bg-accent/8 text-accent"
            : "text-ink-1/60 hover:text-ink-1 hover:bg-ink-1/4"}`}>
			<span className="pl-1">{label}</span>
			{loading ? (<div className="h-4 w-6 bg-ink-1/10 rounded animate-pulse"/>) : (<span className={`text-xs font-medium px-1.5 py-0.5 rounded-md tabular-nums ${active ? "bg-accent/10 text-accent" : "bg-ink-1/8 text-ink-3"}`}>
					{count}
				</span>)}
		</button>);
}

function AlertItem({ alert }) {
    return (<div className="flex gap-4 bg-surface-1 border border-line rounded-xl px-6 py-4">
			{/* Icon */}
			<div className="pt-0.5 shrink-0" style={{ color: ICON_COLOR[alert.category] }}>
				{(() => {
            const Icon = PATTERN_ICON[alert.pattern];
            return <Icon className="size-5"/>;
        })()}
			</div>

			{/* Content */}
			<div className="flex-1 flex flex-col gap-0.5">
				<span className="font-semibold text-sm text-ink-1">{alert.title}</span>
				<p className="text-sm text-ink-3 leading-relaxed text-pretty">
					{alert.description}
				</p>
			</div>

			{/* Time */}
			<p className="text-xs text-ink-3/60 shrink-0 pt-0.5">
				{formatTimeAgo(alert.createdAt)}
			</p>
		</div>);
}

function SkeletonItem() {
    return (<div className="flex gap-4 bg-surface-1 border border-line rounded-xl px-6 py-4">
			{/* Icon — matches size-5 (20px) at pt-0.5 */}
			<div className="pt-0.5 shrink-0">
				<div className="size-5 rounded-md bg-ink-1/10 animate-pulse"/>
			</div>
			{/* Content — matches flex-1 flex flex-col gap-0.5 */}
			<div className="flex-1 flex flex-col gap-0.5">
				{/* Title line — font-semibold text-sm → ~16px tall */}
				<div className="h-[18px] w-48 bg-ink-1/10 rounded animate-pulse"/>
				{/* Description — text-sm leading-relaxed, two lines */}
				<div className="flex flex-col gap-1 mt-0.5">
					<div className="h-[18px] w-full bg-ink-1/10 rounded animate-pulse"/>
					<div className="h-[18px] w-2/3 bg-ink-1/10 rounded animate-pulse"/>
				</div>
			</div>
			{/* Time — text-xs at pt-0.5 */}
			<div className="h-3 w-16 bg-ink-1/10 rounded animate-pulse shrink-0 pt-0.5 mt-0.5"/>
		</div>);
}

export function AlertsPage() {
    const [filter, setFilter] = useState("all");
    const { data: cases = [], isLoading } = useCases();
    const alerts = useMemo(() => cases
        .map(generateAlert)
        .sort((a, b) => b.createdAt.localeCompare(a.createdAt)), [cases]);
    const filtered = useMemo(() => {
        if (filter === "all")
            return alerts;
        return alerts.filter((a) => a.category === filter);
    }, [alerts, filter]);
    const counts = useMemo(() => ({
        all: alerts.length,
        high: alerts.filter((a) => a.category === "high").length,
        update: alerts.filter((a) => a.category === "update").length,
        info: alerts.filter((a) => a.category === "info").length,
    }), [alerts]);
    return (<div className="px-10 py-10">
			{/* Header */}
			<div className="pb-6">
				<h1 className="text-2xl font-bold text-ink-1">Alerts</h1>
				<p className="text-sm text-ink-3 mt-1">
					Stay informed about changes in your network and watchlist.
				</p>
			</div>

			{/* Two-column: cards + filter */}
			<div className="flex gap-8 items-start">
				{/* Alert list */}
				<div className="flex-1 flex flex-col gap-4 min-w-0">
					{isLoading ? (Array.from({ length: 5 }).map((_, i) => <SkeletonItem key={i}/>)) : filtered.length === 0 ? (<p className="text-sm text-ink-3 text-center py-10">
							No alerts in this category.
						</p>) : (filtered.map((alert) => <AlertItem key={alert.id} alert={alert}/>))}
				</div>

				{/* Filter panel */}
				<div className="w-full max-w-60 shrink-0 sticky top-10 flex flex-col">
					<div className="flex flex-col gap-0.5">
						<FilterItem label="All" count={counts.all} active={filter === "all"} loading={isLoading} onClick={() => setFilter("all")}/>
						<FilterItem label="High Priority" count={counts.high} active={filter === "high"} loading={isLoading} onClick={() => setFilter("high")}/>
						<FilterItem label="Updates" count={counts.update} active={filter === "update"} loading={isLoading} onClick={() => setFilter("update")}/>
						<FilterItem label="Info" count={counts.info} active={filter === "info"} loading={isLoading} onClick={() => setFilter("info")}/>
					</div>

					<div className="mt-6 bg-surface-3 rounded-lg px-3 py-3 flex flex-col gap-1.5">
						<div className="flex items-center justify-between">
							<p className="text-sm text-ink-1">Email notifications</p>
							<Switch className="data-[state=unchecked]:bg-ink-1/15 data-[state=checked]:bg-accent *:data-[slot=switch-thumb]:bg-white"/>
						</div>
						<p className="text-xs text-ink-3 text-pretty leading-normal">
							Get notified when high-priority alerts arrive.
						</p>
					</div>
				</div>
			</div>
		</div>);
}
