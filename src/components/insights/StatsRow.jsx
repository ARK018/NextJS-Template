import { formatEur } from "#/lib/utils";
import { StatCard } from "#/components/ui/stat-card";
export function StatsRow({ revenueProtected, hoursSaved, avgSavedPerCheck, hitRate, deltas, }) {
    const highRiskCount = Math.round(revenueProtected / (avgSavedPerCheck || 1));
    return (<div className="flex gap-4">
			<StatCard label="Estimated revenue protected" value={revenueProtected} format={formatEur} subtitle={<>
						<span className="font-semibold">{highRiskCount}</span> high-risk
						clients declined
					</>} delta={deltas.revenueProtected}/>
			<StatCard label="Hours saved" value={hoursSaved} format={(n) => `${n}h`} subtitle={<>
						<span className="font-semibold">Time saved</span> from bad clients.
					</>} delta={deltas.hoursSaved}/>
			<StatCard label="Avg. saved per check" value={avgSavedPerCheck} format={formatEur} subtitle={<>
						Estimated <span className="font-semibold">loss avoided</span> each
						time
					</>} delta={deltas.avgSavedPerCheck}/>
			<StatCard label="Hit Rate" value={hitRate} format={(n) => `${n}%`} subtitle={<>
						Checks that found a{" "}
						<span className="font-semibold">risk signal</span>
					</>} delta={deltas.hitRate}/>
		</div>);
}
