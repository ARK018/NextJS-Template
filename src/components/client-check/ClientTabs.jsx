import { motion } from "framer-motion";
import { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "#/components/ui/tabs";
import { ClientTimeline } from "./ClientTimeline";
import { RiskBreakdown } from "./RiskBreakdown";
export function ClientTabs({ result }) {
    const [activeTab, setActiveTab] = useState("risk");
    return (<Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
			<TabsList className="border-b border-ink-1/10 w-full">
				{[
            { value: "risk", label: "Risk Breakdown" },
            { value: "timeline", label: "Timeline" },
        ].map(({ value, label }) => (<TabsTrigger key={value} value={value}>
						{label}
						{activeTab === value && (<motion.div layoutId="client-tab-indicator" className="absolute bottom-0 left-0 right-0 h-0.5 bg-accent" transition={{ type: "spring", stiffness: 400, damping: 30 }}/>)}
					</TabsTrigger>))}
			</TabsList>

			<TabsContent value="risk" className="pt-6">
				<RiskBreakdown factors={result.riskFactors} caseCount={result.advisors}/>
			</TabsContent>

			<TabsContent value="timeline" className="pt-6">
				<ClientTimeline events={result.timeline}/>
			</TabsContent>
		</Tabs>);
}
