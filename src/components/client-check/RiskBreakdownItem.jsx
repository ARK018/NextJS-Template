export function RiskBreakdownItem({ factor }) {
    const badgeClass = factor.severity === "high"
        ? "bg-red-100 text-red-900"
        : "bg-orange-100 text-orange-900";
    return (<div className="flex items-center justify-between gap-4">
			<div className="flex flex-col min-w-0">
				<p className="text-base text-ink-1">{factor.title}</p>
				<p className="text-sm text-ink-1/60">{factor.description}</p>
			</div>
			<div className={`shrink-0 flex items-center justify-center w-16 py-1.5 rounded-md text-sm font-medium ${badgeClass}`}>
				+{factor.contribution.toFixed(1)}
			</div>
		</div>);
}
