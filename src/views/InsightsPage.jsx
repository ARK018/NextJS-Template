import { useMemo, useState } from "react";
import { ClientResultDrawer } from "#/components/client-check/ClientResultDrawer";
import { computeKpiDeltas, computeKpis, groupByMonth, patternDistribution, } from "#/data/insights";
import { useCases } from "#/hooks/useCases";
import { useClientCheck } from "#/hooks/useClientCheck";
import { ChecksChart } from "#/components/insights/ChecksChart";
import { InsightsPageSkeleton } from "#/components/insights/InsightsPageSkeleton";
import { PatternsChart } from "#/components/insights/PatternsChart";
import { RecentChecksTable } from "#/components/insights/RecentChecksTable";
import { StatsRow } from "#/components/insights/StatsRow";

function ClientDrawer({ email, open, onOpenChange, }) {
    const { data: result, isLoading } = useClientCheck(email);
    return (<ClientResultDrawer open={open} onOpenChange={onOpenChange} result={result ?? undefined} isLoading={isLoading} searchedEmail={email}/>);
}

export function InsightsPage() {
    const { data: cases = [], isLoading } = useCases();
    const [drawerEmail, setDrawerEmail] = useState("");
    const [drawerOpen, setDrawerOpen] = useState(false);
    const kpis = useMemo(() => computeKpis(cases), [cases]);
    const deltas = useMemo(() => computeKpiDeltas(cases), [cases]);
    const monthlyData = useMemo(() => groupByMonth(cases), [cases]);
    const patternData = useMemo(() => patternDistribution(cases), [cases]);
    function handleRowClick(email) {
        setDrawerEmail(email);
        setDrawerOpen(true);
    }
    return (<div className="flex flex-col">
			<header className="px-10 pt-10 pb-0 bg-surface-1">
				<h1 className="text-2xl font-bold text-ink-1">Insights</h1>
				<p className="text-sm text-ink-3 pb-6 pt-1">
					Track performance, revenue protection, and risk patterns across your
					client checks.
				</p>
			</header>

			{isLoading ? (<InsightsPageSkeleton />) : (<div className="flex flex-col gap-4 px-10 pb-8">
					<StatsRow revenueProtected={kpis.revenueProtected} hoursSaved={kpis.hoursSaved} avgSavedPerCheck={kpis.avgSavedPerCheck} hitRate={kpis.hitRate} deltas={deltas}/>

					<div className="grid grid-cols-2 gap-4">
						<div className="bg-surface-1 border border-line rounded-xl p-6 flex flex-col">
							<ChecksChart data={monthlyData}/>
						</div>
						<div className="bg-surface-1 border border-line rounded-xl p-6">
							<PatternsChart data={patternData}/>
						</div>
					</div>

					<div className="bg-surface-1 border border-line rounded-xl px-6 py-5 flex flex-col gap-5">
						<div className="flex flex-col gap-0.5">
							<p className="text-base font-semibold text-ink-1">
								Recent checks
							</p>
							<p className="text-sm text-ink-3">
								Latest client checks and their risk signals
							</p>
						</div>
						<RecentChecksTable cases={cases} onRowClick={handleRowClick}/>
					</div>
				</div>)}

			{drawerEmail && (<ClientDrawer email={drawerEmail} open={drawerOpen} onOpenChange={setDrawerOpen}/>)}
		</div>);
}
