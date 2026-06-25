import { PatternBadge } from "#/components/cases/PatternBadge";
import { ScoreCell } from "#/components/cases/ScoreCell";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow, } from "#/components/ui/table";
import { formatEur } from "#/lib/utils";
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
export function RecentChecksTable({ cases, onRowClick }) {
    const recent = [...cases]
        .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
        .slice(0, 5);
    return (<Table>
			<TableHeader>
				<TableRow className="border-line">
					{[
            "Client",
            "Score",
            "Unpaid",
            "Hrs",
            "Pattern",
            "Region",
            "Last Update",
        ].map((h) => (<TableHead key={h} className="text-xs font-medium text-ink-3 tracking-wide uppercase py-3">
							{h}
						</TableHead>))}
				</TableRow>
			</TableHeader>
			<TableBody>
				{recent.map((c) => (<TableRow key={c.id} className="border-line cursor-pointer hover:bg-ink-1/[0.02] transition-colors" onClick={() => onRowClick(c.email)}>
						<TableCell className="py-4">
							<p className="font-semibold text-ink-1">{c.email}</p>
							<p className="text-sm text-ink-3">{c.serviceType}</p>
						</TableCell>
						<TableCell className="py-4">
							<ScoreCell score={c.score}/>
						</TableCell>
						<TableCell className="py-4 tabular-nums">
							{formatEur(c.unpaidAmount)}
						</TableCell>
						<TableCell className="py-4 tabular-nums">
							{c.hoursInvested}
						</TableCell>
						<TableCell className="py-4">
							<PatternBadge pattern={c.pattern}/>
						</TableCell>
						<TableCell className="py-4 text-ink-1">{c.region}</TableCell>
						<TableCell className="py-4 text-ink-3">
							{formatTimeAgo(c.createdAt)}
						</TableCell>
					</TableRow>))}
			</TableBody>
		</Table>);
}
