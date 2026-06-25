function ShimmerBar({ width = "100%", height = 14, }) {
    return (<div className="rounded bg-ink-1/8 animate-pulse" style={{ width, height }}/>);
}
function SkeletonRow() {
    return (<div className="flex items-center justify-between gap-4">
			<div className="flex flex-col gap-2 flex-1">
				<ShimmerBar width="60%" height={16}/>
				<ShimmerBar width="85%" height={12}/>
			</div>
			<div className="shrink-0">
				<ShimmerBar width={64} height={32}/>
			</div>
		</div>);
}
export function RiskBreakdownSkeleton() {
    return (<div className="flex flex-col gap-6">
			{/* Tab bar skeleton */}
			<div className="flex gap-6 border-b border-ink-1/10 pb-3">
				<ShimmerBar width={120} height={14}/>
				<ShimmerBar width={80} height={14}/>
			</div>

			{/* Risk factors skeleton */}
			<div className="flex flex-col gap-6 p-6 rounded-lg border border-ink-1/8 bg-surface-1">
				<div className="flex flex-col gap-6">
					{Array.from({ length: 4 }, (_, i) => (<SkeletonRow key={i}/>))}
				</div>
				{/* Footer bar */}
				<div className="p-3 rounded-lg bg-ink-1/4">
					<ShimmerBar width="55%" height={14}/>
				</div>
			</div>
		</div>);
}
