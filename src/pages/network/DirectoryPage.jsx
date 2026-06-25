import { useAdvisors, useNetworkStats } from "#/hooks/useNetwork";
import { AdvisorsTable } from "#/components/network/AdvisorsTable";
import { NetworkStatsRow, NetworkStatsRowSkeleton } from "#/components/network/NetworkStatsRow";

export function DirectoryPage() {
    const { data: advisors = [], isLoading } = useAdvisors();
    const { data: stats, isLoading: statsLoading } = useNetworkStats();
    return (<div className="flex flex-col">
			<header className="px-10 pt-10 pb-6 bg-surface-1">
				<h1 className="text-2xl font-bold text-ink-1">Advisor Directory</h1>
				<p className="text-sm text-ink-3 mt-1">
					Tax advisors contributing to the network
				</p>
			</header>

			<div className="flex flex-col gap-4 px-10 py-6">
				{statsLoading ? (<NetworkStatsRowSkeleton />) : (stats && <NetworkStatsRow stats={stats}/>)}

				<div className="bg-surface-1 border border-line rounded-xl px-6 py-5">
					<AdvisorsTable advisors={advisors} loading={isLoading}/>
				</div>
			</div>
		</div>);
}
