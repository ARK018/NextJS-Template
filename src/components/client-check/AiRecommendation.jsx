import { IconAiSpark } from "#/components/Icons";
export function AiRecommendation({ recommendation }) {
    return (<div className="flex flex-col gap-1 p-6 rounded-lg bg-accent/6 w-full">
			<div className="flex items-center gap-2">
				<IconAiSpark width="16" height="16" className="text-accent shrink-0"/>
				<span className="text-xs font-semibold uppercase tracking-wider text-accent">
					AI Recommendation
				</span>
			</div>
			<p className="text-base text-ink-1">{recommendation}</p>
		</div>);
}
