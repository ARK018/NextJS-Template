const PATTERN_COLORS = {
    "serial-non-payer": "#0b1a3b",
    "late-payer": "#1e4d8c",
    "ghosts-after-delivery": "#6aabdd",
    "price-negotiator": "#e86830",
    "scope-creep": "#efc94c",
    "regular-payer": "#eeeadf",
};
const PATTERN_LABELS = {
    "serial-non-payer": "Serial Non-payer",
    "ghosts-after-delivery": "Ghost after delivery",
    "price-negotiator": "Price renegotiation",
    "scope-creep": "Scope creep",
    "late-payer": "Slow / late payment",
    "regular-payer": "Regular payer",
};
export function PatternsChart({ data }) {
    return (<div className="flex flex-col gap-5">
			<div className="flex flex-col gap-0.5">
				<p className="text-base font-semibold text-ink-1">
					Common patterns in network
				</p>
				<p className="text-sm text-ink-3">
					How risk behaviours are distributed across clients
				</p>
			</div>

			{/* Stacked bar */}
			<div className="flex w-full h-4 overflow-hidden">
				{data.map(({ pattern, pct }) => (<div key={pattern} style={{
                width: `${pct}%`,
                backgroundColor: PATTERN_COLORS[pattern],
            }} title={`${PATTERN_LABELS[pattern]}: ${pct}%`}/>))}
			</div>

			{/* Legend */}
			<div className="flex flex-col gap-3">
				{data.map(({ pattern, pct }) => (<div key={pattern} className="flex items-center gap-3">
						<div className="size-2.5 rounded-[4px] shrink-0" style={{ backgroundColor: PATTERN_COLORS[pattern] }}/>
						<span className="flex-1 text-sm text-ink-1">
							{PATTERN_LABELS[pattern]}
						</span>
						<span className="text-sm text-ink-1">{pct}%</span>
					</div>))}
			</div>
		</div>);
}
