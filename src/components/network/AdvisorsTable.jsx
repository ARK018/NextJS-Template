import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow, } from "#/components/ui/table";
function formatJoined(iso) {
    return new Date(iso).toLocaleDateString("en-US", {
        month: "short",
        year: "numeric",
    });
}
const SPECIALTY_STYLES = {
    "Cross-border Tax": { bg: "#1e4d8c30", text: "#1e4d8c" },
    "Corporate Tax": { bg: "#6aabdd40", text: "#1a5a8a" },
    "Income Tax": { bg: "#eeeadf50", text: "#8a6e10" },
    "VAT Compliance": { bg: "#e8683030", text: "#b84a15" },
    "Property Tax": { bg: "#efc94c35", text: "#8a6e10" },
    "Excise Tax": { bg: "#efc94c35", text: "#8a6e10" },
    "International Tax": { bg: "#1e4d8c30", text: "#1e4d8c" },
};
const DEFAULT_STYLE = { bg: "#6aabdd40", text: "#1a5a8a" };
function VerifiedIcon() {
    return (<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" className="inline-block w-4 h-4 shrink-0" aria-label="Verified">
			<path fillRule="evenodd" clipRule="evenodd" d="M10.5354 2.05661C11.4714 1.65952 12.5286 1.65952 13.4646 2.05661L18.7146 4.28388C20.1001 4.8717 21 6.23096 21 7.73606V13C21 17.9705 16.9706 22 12 22C7.02944 22 3 17.9705 3 13V7.73606C3 6.23096 3.89987 4.8717 5.28544 4.28388L10.5354 2.05661ZM15.7702 9.20974C16.0686 9.49706 16.0776 9.97184 15.7902 10.2702L11.4569 14.7702C11.3155 14.917 11.1205 15 10.9167 15C10.7128 15 10.5178 14.917 10.3764 14.7702L8.20976 12.5202C7.92244 12.2218 7.9314 11.7471 8.22977 11.4597C8.52814 11.1724 9.00292 11.1814 9.29024 11.4797L10.9167 13.1687L14.7098 9.22975C14.9971 8.93138 15.4719 8.92242 15.7702 9.20974Z" fill="#3B82F6"/>
		</svg>);
}
function SpecialtyTag({ specialty }) {
    const s = SPECIALTY_STYLES[specialty] ?? DEFAULT_STYLE;
    return (<span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium" style={{ backgroundColor: s.bg, color: s.text }}>
			{specialty}
		</span>);
}
const STATUS_COLOR = {
    Active: "text-green-600",
    Pending: "text-amber-500",
    Inactive: "text-danger",
};
function StatusText({ status }) {
    return (<span className={`text-sm font-medium ${STATUS_COLOR[status]}`}>
			{status}
		</span>);
}
function SkeletonRow() {
    return (<TableRow className="border-line">
			{/* Advisor: name + email stacked */}
			<TableCell className="py-4">
				<div className="flex flex-col gap-1.5">
					<div className="h-[18px] w-32 bg-ink-1/10 rounded animate-pulse"/>
					<div className="h-[18px] w-44 bg-ink-1/10 rounded animate-pulse"/>
				</div>
			</TableCell>
			{/* Specialty: rounded-full pill */}
			<TableCell className="py-4">
				<div className="h-6 w-28 bg-ink-1/10 rounded-full animate-pulse"/>
			</TableCell>
			{/* Region */}
			<TableCell className="py-4">
				<div className="h-[18px] w-24 bg-ink-1/10 rounded animate-pulse"/>
			</TableCell>
			{/* Cases: short number */}
			<TableCell className="py-4">
				<div className="h-[18px] w-8 bg-ink-1/10 rounded animate-pulse"/>
			</TableCell>
			{/* Joined: date */}
			<TableCell className="py-4">
				<div className="h-[18px] w-16 bg-ink-1/10 rounded animate-pulse"/>
			</TableCell>
			{/* Status */}
			<TableCell className="py-4">
				<div className="h-[18px] w-14 bg-ink-1/10 rounded animate-pulse"/>
			</TableCell>
		</TableRow>);
}
export function AdvisorsTable({ advisors, loading }) {
    return (<Table>
			<TableHeader>
				<TableRow className="border-line">
					{["Advisor", "Specialty", "Region", "Cases", "Joined", "Status"].map((h) => (<TableHead key={h} className="text-xs font-medium text-ink-3 tracking-wide uppercase py-3">
								{h}
							</TableHead>))}
				</TableRow>
			</TableHeader>
			<TableBody>
				{loading
            ? Array.from({ length: 6 }).map((_, i) => <SkeletonRow key={i}/>)
            : advisors.map((a) => (<TableRow key={a.id} className="border-line">
								<TableCell className="py-4">
									<div className="flex items-center gap-1.5">
										<p className="font-semibold text-ink-1">{a.name}</p>
										{a.verified && <VerifiedIcon />}
									</div>
									<p className="text-sm text-ink-3">{a.email}</p>
								</TableCell>
								<TableCell className="py-4">
									<SpecialtyTag specialty={a.specialty}/>
								</TableCell>
								<TableCell className="py-4 text-ink-1">{a.region}</TableCell>
								<TableCell className="py-4 tabular-nums font-medium text-ink-1">
									{a.cases}
								</TableCell>
								<TableCell className="py-4 text-ink-3">
									{formatJoined(a.joined)}
								</TableCell>
								<TableCell className="py-4">
									<StatusText status={a.status}/>
								</TableCell>
							</TableRow>))}
			</TableBody>
		</Table>);
}
