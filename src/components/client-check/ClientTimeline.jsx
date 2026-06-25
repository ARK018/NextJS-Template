function formatDate(iso) {
    const d = new Date(iso);
    return d.toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
    });
}
const DOT_COLORS = {
    "serial-non-payer": "bg-red-500",
    "ghosts-after-delivery": "bg-orange-400",
    "late-payer": "bg-amber-400",
    "price-negotiator": "bg-violet-400",
    "scope-creep": "bg-sky-400",
    "regular-payer": "bg-emerald-400",
};
export function ClientTimeline({ events }) {
    if (events.length === 0) {
        return (<div className="p-6 rounded-lg border border-ink-1/8 text-ink-1/40 text-sm">
				No timeline data available.
			</div>);
    }
    return (<div className="relative flex flex-col">
			{events.map((event, i) => {
            const isLast = i === events.length - 1;
            const dotColor = event.isCurrent
                ? "bg-red-500"
                : DOT_COLORS[event.pattern];
            return (<div key={i} className="relative flex gap-4 pb-8 last:pb-0">
						{/* Vertical line */}
						{!isLast && (<div className="absolute left-[5px] top-3 bottom-0 w-0.5 bg-ink-1/10"/>)}

						{/* Dot */}
						<div className="relative z-10 mt-1.5 shrink-0">
							<div className={`size-3 rounded-full ${dotColor}`}/>
						</div>

						{/* Content */}
						<div className="flex items-start justify-between gap-4 min-w-0 flex-1">
							<div className="flex flex-col gap-0.5 min-w-0">
								<p className="text-sm font-semibold text-ink-1">
									{event.isCurrent
                    ? "Now: Contacted You"
                    : `${event.city} \u2022 ${event.advisorName}`}
								</p>
								<p className="text-sm text-ink-1/50">{event.description}</p>
							</div>
							{!event.isCurrent && (<span className="text-sm text-ink-3 shrink-0">
									{formatDate(event.date)}
								</span>)}
						</div>
					</div>);
        })}
		</div>);
}
