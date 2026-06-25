import { useEffect, useRef, useState } from "react";
import { getAuthUser } from "#/lib/auth";
import { useAddAuditNote, useAuditNotes } from "#/hooks/useAuditNotes";
export function AuditThread({ clientEmail }) {
    const { data: notes = [], isLoading } = useAuditNotes(clientEmail);
    const addNote = useAddAuditNote();
    const [text, setText] = useState("");
    const scrollRef = useRef(null);
    const user = getAuthUser();
    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
    }, [notes]);
    function handleSubmit() {
        const trimmed = text.trim();
        if (!trimmed)
            return;
        addNote.mutate({
            clientEmail,
            text: trimmed,
            advisorName: user?.name ?? "You",
            advisorAvatar: "",
        });
        setText("");
    }
    return (<div className="flex flex-col h-full p-8">
			{/* Header */}
			<div className="shrink-0">
				<div className="flex items-center gap-2">
					<h2 className="text-sm font-semibold text-ink-1">Audit Notes</h2>
					{notes.length > 0 && (<span className="inline-flex items-center justify-center h-5 min-w-5 px-1.5 rounded-full bg-ink-1/8 text-xs font-medium text-ink-1/60">
							{notes.length}
						</span>)}
				</div>
				<p className="text-sm text-ink-1/50 mt-0.5">
					Back-and-forth between advisors about this client
				</p>
			</div>

			{/* Notes thread */}
			<div ref={scrollRef} className="flex-1 overflow-y-auto mt-6 flex flex-col gap-3">
				{isLoading ? (<ThreadSkeleton />) : notes.length === 0 ? (<EmptyState />) : (notes.map((note) => (<NoteBubble key={note.id} note={note} isOwn={note.advisorName === (user?.name ?? "")}/>)))}
			</div>

			{/* Input */}
			<div className="shrink-0 mt-4 flex gap-2">
				<input type="text" value={text} onChange={(e) => setText(e.target.value)} onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                handleSubmit();
            }
        }} placeholder="Add a note..." className="flex-1 rounded-lg border border-ink-1/12 bg-surface-1 px-3 py-2 text-sm text-ink-1 placeholder:text-ink-1/30 focus:outline-none focus:ring-1 focus:ring-ink-1/20"/>
				<button type="button" onClick={handleSubmit} disabled={!text.trim() || addNote.isPending} className="shrink-0 rounded-lg bg-ink-1 px-3 py-2 text-sm font-medium text-surface-1 disabled:opacity-40 hover:bg-ink-1/90 transition-colors">
					{addNote.isPending ? "..." : "Send"}
				</button>
			</div>
		</div>);
}
function NoteBubble({ note, isOwn, }) {
    const date = new Date(note.createdAt);
    const formattedDate = date.toLocaleDateString("en-GB", {
        day: "numeric",
        month: "short",
        year: "numeric",
    });
    const formattedTime = date.toLocaleTimeString("en-GB", {
        hour: "2-digit",
        minute: "2-digit",
    });
    const initials = note.advisorName
        ? note.advisorName
            .split(" ")
            .map((w) => w[0])
            .join("")
            .slice(0, 2)
            .toUpperCase()
        : "?";
    return (<div className={`flex gap-2.5 ${isOwn ? "flex-row-reverse" : "flex-row"}`}>
			{/* Avatar */}
			{note.advisorAvatar ? (<img src={note.advisorAvatar} alt={note.advisorName} className="size-7 rounded-full object-cover shrink-0 ring-1 ring-ink-1/10 mt-0.5"/>) : (<div className="size-7 rounded-full bg-ink-1/10 flex items-center justify-center shrink-0 text-xs font-semibold text-ink-1/50 mt-0.5">
					{initials}
				</div>)}

			{/* Bubble */}
			<div className={`max-w-[85%] rounded-xl px-3.5 py-2.5 ${isOwn
            ? "bg-ink-1 text-surface-1"
            : "bg-surface-1 border border-ink-1/8 text-ink-1"}`}>
				{/* Advisor name */}
				{!isOwn && (<p className={`text-xs font-medium mb-1 ${isOwn ? "text-surface-1/70" : "text-ink-1/60"}`}>
						{note.advisorName || "Anonymous"}
					</p>)}

				{/* Note text */}
				<p className="text-sm leading-relaxed">{note.text}</p>

				{/* Footer: source badge + date */}
				<div className={`flex items-center gap-2 mt-1.5 ${isOwn ? "justify-end" : "justify-start"}`}>
					{note.source === "case" && (<span className={`text-[10px] px-1.5 py-0.5 rounded-full ${isOwn
                ? "bg-surface-1/15 text-surface-1/60"
                : "bg-ink-1/6 text-ink-1/40"}`}>
							from case
						</span>)}
					<span className={`text-[10px] ${isOwn ? "text-surface-1/50" : "text-ink-1/35"}`}>
						{formattedDate} {formattedTime}
					</span>
				</div>
			</div>
		</div>);
}
function EmptyState() {
    return (<div className="flex flex-col items-center justify-center h-full gap-2 text-center">
			<div className="size-10 rounded-full bg-ink-1/6 flex items-center justify-center mb-1">
				<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-ink-1/30">
					<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
				</svg>
			</div>
			<p className="text-sm text-ink-1/40">
				No notes yet. Start the conversation.
			</p>
		</div>);
}
function ThreadSkeleton() {
    return (<div className="flex flex-col gap-3">
			{Array.from({ length: 3 }, (_, i) => (<div key={i} className={`flex gap-2.5 ${i % 2 === 0 ? "flex-row" : "flex-row-reverse"}`}>
					<div className="size-7 rounded-full bg-ink-1/8 animate-pulse shrink-0"/>
					<div className={`rounded-xl px-3.5 py-2.5 border border-ink-1/8 bg-surface-1 ${i % 2 === 0 ? "w-[70%]" : "w-[60%]"}`}>
						<div className="h-3 w-16 rounded bg-ink-1/8 animate-pulse mb-2"/>
						<div className="h-3 w-full rounded bg-ink-1/8 animate-pulse mb-1"/>
						<div className="h-3 w-3/4 rounded bg-ink-1/8 animate-pulse"/>
					</div>
				</div>))}
		</div>);
}
