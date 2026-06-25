import { useState } from "react";
import { getAdvisors } from "#/data/network";
import { getCases } from "#/data/cases";
import { useClientShares, useAddClientShare, useUpdateShareStatus, } from "#/hooks/useClientShares";
const STATUS_STYLES = {
    pending: "bg-amber-50 text-amber-700 border-amber-200",
    accepted: "bg-emerald-50 text-emerald-700 border-emerald-200",
    declined: "bg-red-50 text-red-700 border-red-200",
};
export function ClientSharePanel() {
    const { data: shares = [], isLoading } = useClientShares();
    const [showForm, setShowForm] = useState(false);
    const [filter, setFilter] = useState("all");
    const filtered = filter === "all" ? shares : shares.filter((s) => s.status === filter);
    return (<div className="flex flex-col gap-5">
			{/* Header row */}
			<div className="flex items-center justify-between">
				<div className="flex flex-col gap-0.5">
					<p className="text-base font-semibold text-ink-1">
						Shared Clients & Commissions
					</p>
					<p className="text-sm text-ink-3">
						Refer clients to other advisors and earn commissions
					</p>
				</div>
				<button type="button" onClick={() => setShowForm(true)} className="rounded-lg bg-ink-1 px-4 py-2 text-sm font-medium text-surface-1 hover:bg-ink-1/90 transition-colors">
					Share Client
				</button>
			</div>

			{/* Filter tabs */}
			<div className="flex gap-2">
				{["all", "pending", "accepted", "declined"].map((f) => (<button key={f} type="button" onClick={() => setFilter(f)} className={`rounded-full px-3 py-1 text-xs font-medium capitalize transition-colors ${filter === f
                ? "bg-ink-1 text-surface-1"
                : "bg-ink-1/6 text-ink-1/60 hover:bg-ink-1/10"}`}>
						{f}
						{f !== "all" && (<span className="ml-1">
								({shares.filter((s) => f === "all" || s.status === f).length})
							</span>)}
					</button>))}
			</div>

			{/* Share list */}
			{isLoading ? (<SharesSkeleton />) : filtered.length === 0 ? (<div className="text-center py-12 text-sm text-ink-1/40">
					No shared clients yet.
				</div>) : (<div className="flex flex-col gap-3">
					{filtered.map((share) => (<ShareCard key={share.id} share={share}/>))}
				</div>)}

			{/* Share form modal */}
			{showForm && <ShareForm onClose={() => setShowForm(false)}/>}
		</div>);
}
function ShareCard({ share }) {
    const updateStatus = useUpdateShareStatus();
    const date = new Date(share.createdAt).toLocaleDateString("en-GB", {
        day: "numeric",
        month: "short",
        year: "numeric",
    });
    return (<div className="rounded-xl border border-ink-1/8 bg-surface-1 p-4 flex flex-col gap-3">
			<div className="flex items-start justify-between">
				<div>
					<p className="text-sm font-medium text-ink-1">
						{share.clientName}
					</p>
					<p className="text-xs text-ink-1/50">{share.clientEmail}</p>
				</div>
				<span className={`text-xs px-2 py-0.5 rounded-full border font-medium ${STATUS_STYLES[share.status]}`}>
					{share.status}
				</span>
			</div>

			<div className="flex items-center gap-4 text-xs text-ink-1/60">
				<span>
					From: <span className="text-ink-1">{share.fromAdvisorName}</span>
				</span>
				<span className="text-ink-1/20">&#8594;</span>
				<span>
					To: <span className="text-ink-1">{share.toAdvisorName}</span>
				</span>
			</div>

			<div className="flex items-center gap-4 text-xs">
				<span className="text-ink-1/60">
					Commission:{" "}
					<span className="font-semibold text-ink-1">
						{share.commissionPercent}%
					</span>
				</span>
				<span className="text-ink-1/40">{date}</span>
			</div>

			{share.note && (<p className="text-xs text-ink-1/50 bg-ink-1/3 rounded-lg px-3 py-2">
					{share.note}
				</p>)}

			{share.status === "pending" && (<div className="flex gap-2 pt-1">
					<button type="button" onClick={() => updateStatus.mutate({ id: share.id, status: "accepted" })} disabled={updateStatus.isPending} className="rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-emerald-700 transition-colors disabled:opacity-50">
						Accept
					</button>
					<button type="button" onClick={() => updateStatus.mutate({ id: share.id, status: "declined" })} disabled={updateStatus.isPending} className="rounded-lg bg-ink-1/6 px-3 py-1.5 text-xs font-medium text-ink-1/60 hover:bg-ink-1/10 transition-colors disabled:opacity-50">
						Decline
					</button>
				</div>)}
		</div>);
}
function ShareForm({ onClose }) {
    const addShare = useAddClientShare();
    const advisors = getAdvisors();
    const cases = getCases();
    // Get unique clients from cases
    const clientMap = new Map();
    for (const c of cases) {
        if (!clientMap.has(c.email)) {
            clientMap.set(c.email, c.clientName);
        }
    }
    const clients = Array.from(clientMap, ([email, name]) => ({ email, name }));
    const [selectedClient, setSelectedClient] = useState("");
    const [selectedAdvisor, setSelectedAdvisor] = useState("");
    const [commission, setCommission] = useState("10");
    const [note, setNote] = useState("");
    function handleSubmit(e) {
        e.preventDefault();
        const client = clients.find((c) => c.email === selectedClient);
        const advisor = advisors.find((a) => a.id === selectedAdvisor);
        if (!client || !advisor)
            return;
        addShare.mutate({
            clientEmail: client.email,
            clientName: client.name,
            fromAdvisorId: "1", // current user — simplified
            fromAdvisorName: "Dr. Thomas Muller",
            toAdvisorId: advisor.id,
            toAdvisorName: advisor.name,
            commissionPercent: Number(commission),
            note: note.trim() || undefined,
        }, {
            onSuccess: () => onClose(),
        });
    }
    return (<div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
			<div className="bg-surface-1 rounded-2xl p-6 w-full max-w-md shadow-2xl">
				<h3 className="text-lg font-semibold text-ink-1 mb-4">
					Share Client
				</h3>
				<form onSubmit={handleSubmit} className="flex flex-col gap-4">
					{/* Client select */}
					<div className="flex flex-col gap-1.5">
						<label className="text-xs font-medium text-ink-1/60">
							Client
						</label>
						<select value={selectedClient} onChange={(e) => setSelectedClient(e.target.value)} className="rounded-lg border border-ink-1/12 bg-surface-1 px-3 py-2 text-sm text-ink-1" required>
							<option value="">Select a client...</option>
							{clients.map((c) => (<option key={c.email} value={c.email}>
									{c.name} ({c.email})
								</option>))}
						</select>
					</div>

					{/* Advisor select */}
					<div className="flex flex-col gap-1.5">
						<label className="text-xs font-medium text-ink-1/60">
							Refer to Advisor
						</label>
						<select value={selectedAdvisor} onChange={(e) => setSelectedAdvisor(e.target.value)} className="rounded-lg border border-ink-1/12 bg-surface-1 px-3 py-2 text-sm text-ink-1" required>
							<option value="">Select an advisor...</option>
							{advisors.map((a) => (<option key={a.id} value={a.id}>
									{a.name} — {a.specialty}
								</option>))}
						</select>
					</div>

					{/* Commission */}
					<div className="flex flex-col gap-1.5">
						<label className="text-xs font-medium text-ink-1/60">
							Commission %
						</label>
						<div className="flex gap-2">
							{["5", "10", "15", "20"].map((pct) => (<button key={pct} type="button" onClick={() => setCommission(pct)} className={`rounded-lg px-3 py-1.5 text-sm font-medium transition-colors ${commission === pct
                ? "bg-ink-1 text-surface-1"
                : "bg-ink-1/6 text-ink-1/60 hover:bg-ink-1/10"}`}>
									{pct}%
								</button>))}
							<input type="number" value={commission} onChange={(e) => setCommission(e.target.value)} min="1" max="50" className="w-16 rounded-lg border border-ink-1/12 bg-surface-1 px-2 py-1.5 text-sm text-ink-1 text-center"/>
						</div>
					</div>

					{/* Note */}
					<div className="flex flex-col gap-1.5">
						<label className="text-xs font-medium text-ink-1/60">
							Note (optional)
						</label>
						<textarea value={note} onChange={(e) => setNote(e.target.value)} placeholder="Add context about the referral..." rows={2} className="rounded-lg border border-ink-1/12 bg-surface-1 px-3 py-2 text-sm text-ink-1 placeholder:text-ink-1/30 resize-none"/>
					</div>

					{/* Actions */}
					<div className="flex gap-2 justify-end pt-2">
						<button type="button" onClick={onClose} className="rounded-lg px-4 py-2 text-sm font-medium text-ink-1/60 hover:bg-ink-1/6 transition-colors">
							Cancel
						</button>
						<button type="submit" disabled={!selectedClient || !selectedAdvisor || addShare.isPending} className="rounded-lg bg-ink-1 px-4 py-2 text-sm font-medium text-surface-1 hover:bg-ink-1/90 transition-colors disabled:opacity-40">
							{addShare.isPending ? "Sharing..." : "Share Client"}
						</button>
					</div>
				</form>
			</div>
		</div>);
}
function SharesSkeleton() {
    return (<div className="flex flex-col gap-3">
			{Array.from({ length: 3 }, (_, i) => (<div key={i} className="rounded-xl border border-ink-1/8 bg-surface-1 p-4 flex flex-col gap-3">
					<div className="flex justify-between">
						<div className="flex flex-col gap-1">
							<div className="h-4 w-32 rounded bg-ink-1/8 animate-pulse"/>
							<div className="h-3 w-40 rounded bg-ink-1/8 animate-pulse"/>
						</div>
						<div className="h-5 w-16 rounded-full bg-ink-1/8 animate-pulse"/>
					</div>
					<div className="h-3 w-48 rounded bg-ink-1/8 animate-pulse"/>
				</div>))}
		</div>);
}
