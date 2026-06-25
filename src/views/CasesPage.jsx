import { useEffect, useMemo, useRef, useState } from "react";
import { ClientResultDrawer } from "#/components/client-check/ClientResultDrawer";
import { Button } from "#/components/ui/button";
import { StatCard } from "#/components/ui/stat-card";
import { useCases } from "#/hooks/useCases";
import { useClientCheck } from "#/hooks/useClientCheck";
import { AddCaseSheet } from "#/components/cases/AddCaseSheet";
import { CasesTable } from "#/components/cases/CasesTable";

function filterByRisk(cases, tab) {
    if (tab === "high")
        return cases.filter((c) => c.score < 40);
    if (tab === "medium")
        return cases.filter((c) => c.score >= 40 && c.score < 70);
    if (tab === "low")
        return cases.filter((c) => c.score >= 70);
    return cases;
}

export function CasesPage() {
    const [sheetOpen, setSheetOpen] = useState(false);
    const [activeFilter, setActiveFilter] = useState("all");
    const [drawerOpen, setDrawerOpen] = useState(false);
    const [selectedEmail, setSelectedEmail] = useState("");
    const closeTimer = useRef(undefined);
    const { data: cases = [], isLoading } = useCases();
    const { data: clientResult, isLoading: isClientLoading } = useClientCheck(selectedEmail);
    const counts = useMemo(() => ({
        all: cases.length,
        high: cases.filter((c) => c.score < 40).length,
        medium: cases.filter((c) => c.score >= 40 && c.score < 70).length,
        low: cases.filter((c) => c.score >= 70).length,
    }), [cases]);
    const filtered = useMemo(() => filterByRisk(cases, activeFilter), [cases, activeFilter]);
    useEffect(() => () => clearTimeout(closeTimer.current), []);
    function handleRowClick(caseItem) {
        setSelectedEmail(caseItem.email);
        setDrawerOpen(true);
    }
    function handleDrawerOpenChange(open) {
        setDrawerOpen(open);
        if (!open) {
            closeTimer.current = setTimeout(() => setSelectedEmail(""), 300);
        }
    }
    return (<ClientResultDrawer open={drawerOpen} onOpenChange={handleDrawerOpenChange} result={clientResult ?? undefined} isLoading={isClientLoading} searchedEmail={selectedEmail}>
			<div className="flex flex-col">
				<header className="px-10 pt-10 pb-0 bg-surface-1">
					<div className="flex items-start justify-between pb-6">
						<div>
							<h1 className="text-2xl font-bold text-ink-1">Cases</h1>
							<p className="text-sm text-ink-3 mt-1">
								Track and manage your client risk cases.
							</p>
						</div>
						<Button onClick={() => setSheetOpen(true)} className="rounded-full">
							+ Create Case
						</Button>
					</div>
				</header>

				<div className="flex flex-col gap-4 px-10 pb-8">
					<div className="flex gap-4">
						<StatCard label="Total cases" value={counts.all} animate={false} active={activeFilter === "all"} onClick={() => setActiveFilter("all")}/>
						<StatCard label="High risk" value={counts.high} animate={false} active={activeFilter === "high"} onClick={() => setActiveFilter("high")}/>
						<StatCard label="Medium risk" value={counts.medium} animate={false} active={activeFilter === "medium"} onClick={() => setActiveFilter("medium")}/>
						<StatCard label="Low risk" value={counts.low} animate={false} active={activeFilter === "low"} onClick={() => setActiveFilter("low")}/>
					</div>

					<div className="bg-surface-1 border border-line rounded-xl px-6 py-5">
						<CasesTable cases={filtered} isLoading={isLoading} onRowClick={handleRowClick}/>
					</div>
				</div>
			</div>

			<AddCaseSheet open={sheetOpen} onOpenChange={setSheetOpen}/>
		</ClientResultDrawer>);
}
