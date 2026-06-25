import { useState } from "react";
import { useAdvisors, useNetworkStats } from "#/hooks/useNetwork";
import { AdvisorsTable } from "#/components/network/AdvisorsTable";
import { ClientSharePanel } from "#/components/network/ClientSharePanel";
import { NetworkForum } from "#/components/network/NetworkForum";
import { NetworkMessages } from "#/components/network/NetworkMessages";
import { NetworkStatsRow, NetworkStatsRowSkeleton } from "#/components/network/NetworkStatsRow";

const TABS = [
    { id: "directory", label: "Directory" },
    { id: "sharing", label: "Client Sharing" },
    { id: "messages", label: "Messages" },
    { id: "forum", label: "Forum" },
];

export function NetworkPage() {
    const { data: advisors = [], isLoading } = useAdvisors();
    const { data: stats, isLoading: statsLoading } = useNetworkStats();
    const [activeTab, setActiveTab] = useState("directory");
    return (<div className="flex flex-col">
			<header className="px-10 pt-10 pb-0 bg-surface-1">
				<h1 className="text-2xl font-bold text-ink-1">Network</h1>
				<p className="text-sm text-ink-3 mt-1 pb-4">
					Advisor intelligence network. You contribute, you benefit.
				</p>

				{/* Tab navigation */}
				<div className="flex gap-1 border-b border-ink-1/8">
					{TABS.map((tab) => (<button key={tab.id} type="button" onClick={() => setActiveTab(tab.id)} className={`px-4 py-2.5 text-sm font-medium transition-colors relative ${activeTab === tab.id
                ? "text-ink-1"
                : "text-ink-1/50 hover:text-ink-1/70"}`}>
							{tab.label}
							{activeTab === tab.id && (<span className="absolute bottom-0 left-0 right-0 h-0.5 bg-ink-1 rounded-full"/>)}
						</button>))}
				</div>
			</header>

			<div className="flex flex-col gap-4 px-10 py-6">
				{activeTab === "directory" && (<>
						{statsLoading ? (<NetworkStatsRowSkeleton />) : (stats && <NetworkStatsRow stats={stats}/>)}

						<div className="bg-surface-1 border border-line rounded-xl px-6 py-5 flex flex-col gap-5">
							<div className="flex flex-col gap-0.5">
								<p className="text-base font-semibold text-ink-1">
									Advisors
								</p>
								<p className="text-sm text-ink-3">
									Tax advisors contributing to the network
								</p>
							</div>
							<AdvisorsTable advisors={advisors} loading={isLoading}/>
						</div>
					</>)}

				{activeTab === "sharing" && (<div className="bg-surface-1 border border-line rounded-xl px-6 py-5">
						<ClientSharePanel />
					</div>)}

				{activeTab === "messages" && (<div className="bg-surface-1 border border-line rounded-xl px-6 py-5">
						<NetworkMessages />
					</div>)}

				{activeTab === "forum" && (<div className="bg-surface-1 border border-line rounded-xl px-6 py-5">
						<NetworkForum />
					</div>)}
			</div>
		</div>);
}
