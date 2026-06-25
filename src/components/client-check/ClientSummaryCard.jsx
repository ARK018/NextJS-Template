import { IconAiSpark } from "#/components/Icons";
import { zoneColor } from "#/data/client-check";
import { formatEur } from "#/lib/utils";
import { RiskGauge } from "./RiskGauge";
function cardBackground(score) {
    if (score < 1)
        return "rgba(239,68,68,0.10)";
    if (score < 2)
        return "rgba(249,115,22,0.10)";
    if (score < 3)
        return "rgba(234,179,8,0.10)";
    if (score < 4)
        return "rgba(34,197,94,0.10)";
    return "rgba(21,128,61,0.10)";
}
export function ClientSummaryCard({ result }) {
    return (<div className="flex flex-col gap-12">
			<div className="flex flex-col">
				<p className="text-2xl font-bold text-ink-1">{result.clientName}</p>
				<p className="text-sm text-ink-1/60">{result.email}</p>
			</div>

			<div className="flex justify-between items-stretch gap-4 p-6 rounded-lg w-full" style={{ backgroundColor: cardBackground(result.displayScore) }}>
				<div className="flex flex-col gap-6">
					<div className="flex flex-col gap-1">
						<div className="flex items-center gap-2">
							<IconAiSpark width="16" height="16" style={{ color: zoneColor(result.displayScore) }} className="shrink-0"/>
							<span className="text-xs font-semibold uppercase tracking-wider" style={{ color: zoneColor(result.displayScore) }}>
								AI Recommendation
							</span>
						</div>
						<p className="text-base text-ink-2 text-pretty">
							{result.recommendation}
						</p>
					</div>

					<div className="flex items-start justify-between">
						<div className="flex gap-12">
							<div>
								<p className="text-xl font-semibold text-ink-1">
									{result.hoursWasted}
								</p>
								<p className="text-sm text-ink-1/60">Hours wasted</p>
							</div>
							<div>
								<p className="text-xl font-semibold text-ink-1">
									{formatEur(result.unpaid)}
								</p>
								<p className="text-sm text-ink-1/60">Unpaid</p>
							</div>
							<div>
								<p className="text-xl font-semibold text-ink-1">
									{result.advisors}
								</p>
								<p className="text-sm text-ink-1/60">Advisors</p>
							</div>
						</div>
					</div>
				</div>

				<RiskGauge displayScore={result.displayScore} bandLabel={result.bandLabel}/>
			</div>
		</div>);
}
