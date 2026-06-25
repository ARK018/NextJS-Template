import { StatCard, StatCardSkeleton } from "#/components/ui/stat-card";
export function NetworkStatsRowSkeleton() {
    return (<div className="flex gap-4">
			{Array.from({ length: 4 }).map((_, i) => (<StatCardSkeleton key={i}/>))}
		</div>);
}
export function NetworkStatsRow({ stats }) {
    return (<div className="flex gap-4">
			<StatCard label="Advisors in network" value={stats.advisorsInNetwork} animate={false} subtitle={`${stats.joinedThisMonth} joined this month`} delta={stats.deltas.advisorsInNetwork}/>
			<StatCard label="Total cases shared" value={stats.totalCasesShared} animate={false} subtitle={`${stats.casesThisMonth} this month`} delta={stats.deltas.totalCasesShared}/>
			<StatCard label="Clients flagged" value={stats.clientsFlagged} animate={false} subtitle="Unique risky clients" delta={stats.deltas.clientsFlagged}/>
			<StatCard label="Your contributions" value={stats.yourContributions} animate={false} subtitle={`Top ${stats.contributorPercentile}% contributor`} delta={stats.deltas.yourContributions}/>
		</div>);
}
