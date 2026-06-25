import { flexRender, getCoreRowModel, useReactTable, } from "@tanstack/react-table";
import { Skeleton } from "#/components/ui/skeleton";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow, } from "#/components/ui/table";
import { formatEur } from "#/lib/utils";
import { PatternBadge } from "./PatternBadge";
import { ScoreCell } from "./ScoreCell";
function formatTimeAgo(iso) {
    const date = new Date(iso);
    const diffMs = Date.now() - date.getTime();
    const mins = Math.round(diffMs / 60_000);
    if (mins < 1)
        return "Now";
    if (mins < 60)
        return `${mins}m ago`;
    const hours = Math.round(mins / 60);
    if (hours < 24)
        return `${hours}h ago`;
    const days = Math.round(hours / 24);
    if (days < 7)
        return `${days}d ago`;
    const weeks = Math.round(days / 7);
    if (weeks < 5)
        return `${weeks}w ago`;
    return date.toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
    });
}
const columns = [
    {
        accessorKey: "email",
        header: "CLIENT",
        cell: ({ row }) => (<div>
				<p className="font-semibold text-ink-1">{row.original.email}</p>
				<p className="text-sm text-ink-3">{row.original.serviceType}</p>
			</div>),
    },
    {
        accessorKey: "score",
        header: "SCORE",
        cell: ({ getValue }) => <ScoreCell score={getValue()}/>,
    },
    {
        accessorKey: "unpaidAmount",
        header: "UNPAID",
        cell: ({ getValue }) => (<span className="tabular-nums">{formatEur(getValue())}</span>),
    },
    {
        accessorKey: "hoursInvested",
        header: "HRS",
        cell: ({ getValue }) => (<span className="tabular-nums">{getValue()}</span>),
    },
    {
        accessorKey: "pattern",
        header: "PATTERN",
        cell: ({ getValue }) => (<PatternBadge pattern={getValue()}/>),
    },
    {
        accessorKey: "region",
        header: "REGION",
        cell: ({ getValue }) => (<span className="text-ink-1">{getValue()}</span>),
    },
    {
        accessorKey: "createdAt",
        header: "LAST UPDATE",
        cell: ({ getValue }) => (<span className="text-ink-3">{formatTimeAgo(getValue())}</span>),
    },
];
export function CasesTable({ cases, isLoading, onRowClick }) {
    const table = useReactTable({
        data: cases,
        columns,
        getCoreRowModel: getCoreRowModel(),
    });
    return (<Table>
			<TableHeader>
				{table.getHeaderGroups().map((headerGroup) => (<TableRow key={headerGroup.id} className="border-line">
						{headerGroup.headers.map((header) => (<TableHead key={header.id} className="text-xs font-medium text-ink-3 tracking-wide uppercase py-3">
								{flexRender(header.column.columnDef.header, header.getContext())}
							</TableHead>))}
					</TableRow>))}
			</TableHeader>
			<TableBody>
				{isLoading ? (Array.from({ length: 5 }).map((_, i) => (<TableRow key={i} className="border-line">
							{/* CLIENT */}
							<TableCell className="py-4">
								<div className="flex flex-col gap-1.5">
									<Skeleton className="h-3.5 w-36 rounded"/>
									<Skeleton className="h-3 w-20 rounded"/>
								</div>
							</TableCell>
							{/* SCORE */}
							<TableCell className="py-4">
								<div className="flex items-center gap-1.5">
									<Skeleton className="h-3 w-3 rounded-sm"/>
									<Skeleton className="h-3.5 w-6 rounded"/>
								</div>
							</TableCell>
							{/* UNPAID */}
							<TableCell className="py-4">
								<Skeleton className="h-3.5 w-16 rounded"/>
							</TableCell>
							{/* HRS */}
							<TableCell className="py-4">
								<Skeleton className="h-3.5 w-6 rounded"/>
							</TableCell>
							{/* PATTERN */}
							<TableCell className="py-4">
								<Skeleton className="h-6 w-28 rounded-full"/>
							</TableCell>
							{/* REGION */}
							<TableCell className="py-4">
								<Skeleton className="h-3.5 w-28 rounded"/>
							</TableCell>
							{/* LAST UPDATE */}
							<TableCell className="py-4">
								<Skeleton className="h-3.5 w-8 rounded"/>
							</TableCell>
						</TableRow>))) : table.getRowModel().rows.length === 0 ? (<TableRow>
						<TableCell colSpan={columns.length} className="text-center text-ink-3 py-12">
							No cases found.
						</TableCell>
					</TableRow>) : (table.getRowModel().rows.map((row) => (<TableRow key={row.id} className="border-line hover:bg-surface-2 transition-colors cursor-pointer" onClick={() => onRowClick?.(row.original)}>
							{row.getVisibleCells().map((cell) => (<TableCell key={cell.id} className="py-4">
									{flexRender(cell.column.columnDef.cell, cell.getContext())}
								</TableCell>))}
						</TableRow>)))}
			</TableBody>
		</Table>);
}
