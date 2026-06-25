function ShimmerBar({ width = "100%", height = 14, }) {
    return (<div className="rounded bg-ink-1/8 animate-pulse" style={{ width, height }}/>);
}
function NoteCardSkeleton() {
    return (<div className="rounded-lg border border-ink-1/8 bg-surface-1 p-4 flex flex-col gap-3">
			<div className="flex flex-col gap-2">
				<ShimmerBar width="100%" height={14}/>
				<ShimmerBar width="75%" height={14}/>
			</div>
			<div className="flex items-center gap-2.5">
				<div className="size-7 rounded-full bg-ink-1/8 animate-pulse shrink-0"/>
				<div className="flex flex-col gap-1">
					<ShimmerBar width={100} height={12}/>
					<ShimmerBar width={60} height={10}/>
				</div>
			</div>
		</div>);
}
export function CommunityNotesSkeleton() {
    return (<div className="flex flex-col gap-8 p-8">
			{/* Header skeleton */}
			<div className="flex flex-col gap-1.5">
				<div className="flex items-center gap-2">
					<ShimmerBar width={120} height={14}/>
					<div className="h-5 w-5 rounded-full bg-ink-1/8 animate-pulse"/>
				</div>
				<ShimmerBar width="80%" height={12}/>
			</div>

			{/* Note cards skeleton */}
			<div className="flex flex-col gap-4">
				{Array.from({ length: 3 }, (_, i) => (<NoteCardSkeleton key={i}/>))}
			</div>
		</div>);
}
