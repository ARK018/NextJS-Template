import { Skeleton } from "#/components/ui/skeleton";
import { StatCardSkeleton } from "#/components/ui/stat-card";
function ChartSkeleton({ lines }) {
    return (<div className="flex flex-col gap-3 flex-1 min-h-0">
			<div className="flex flex-col gap-1.5">
				<Skeleton className="h-5 w-40"/>
				<Skeleton className="h-4 w-56"/>
			</div>
			{lines !== undefined ? (<div className="flex flex-col gap-3 mt-2">
					<Skeleton className="h-4 w-full"/>
					{Array.from({ length: lines }).map((_, i) => (<div key={i} className="flex items-center gap-3">
							<Skeleton className="size-2.5 rounded-[4px]"/>
							<Skeleton className="h-4 flex-1"/>
							<Skeleton className="h-4 w-10"/>
						</div>))}
				</div>) : (<Skeleton className="flex-1 min-h-[200px] w-full rounded-lg"/>)}
		</div>);
}
function TableSkeleton() {
    return (<div className="flex flex-col gap-3">
			<Skeleton className="h-4 w-full"/>
			{Array.from({ length: 5 }).map((_, i) => (<Skeleton key={i} className="h-12 w-full"/>))}
		</div>);
}
export function InsightsPageSkeleton() {
    return (<div className="flex flex-col gap-4 px-10 pb-8">
			<div className="flex gap-4">
				{Array.from({ length: 4 }).map((_, i) => (<StatCardSkeleton key={i}/>))}
			</div>

			<div className="grid grid-cols-2 gap-4">
				<div className="bg-surface-1 border border-line rounded-xl p-6 flex flex-col">
					<ChartSkeleton />
				</div>
				<div className="bg-surface-1 border border-line rounded-xl p-6">
					<ChartSkeleton lines={6}/>
				</div>
			</div>

			<div className="bg-surface-1 border border-line rounded-xl px-6 py-5 flex flex-col gap-5">
				<div className="flex flex-col gap-1.5">
					<Skeleton className="h-5 w-32"/>
					<Skeleton className="h-4 w-56"/>
				</div>
				<TableSkeleton />
			</div>
		</div>);
}
