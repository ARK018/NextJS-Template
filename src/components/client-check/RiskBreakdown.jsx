import { IconAiSpark } from "#/components/Icons";
import { RiskBreakdownItem } from "./RiskBreakdownItem";
export function RiskBreakdown({ factors, caseCount }) {
    return (<div className="flex flex-col gap-6 p-6 rounded-lg border border-ink-1/8 bg-surface-1">
			<div className="flex flex-col gap-6">
				{factors.map((factor) => (<RiskBreakdownItem key={factor.title} factor={factor}/>))}
			</div>
			<div className="flex items-center gap-2 p-3 rounded-lg bg-accent/4">
				<IconAiSpark width="16" height="16" className="text-accent shrink-0"/>
				<p className="text-sm text-ink-1">
					Score derived from {caseCount} case{caseCount !== 1 ? "s" : ""} in the
					network
				</p>
			</div>
		</div>);
}
