export function CommunityNotesList({ notes }) {
    return (<div className="flex flex-col gap-8 p-8">
			{/* Header */}
			<div className="shrink-0">
				<div className="flex items-center gap-2">
					<h2 className="text-sm font-semibold text-ink-1">Community Notes</h2>
					{notes.length > 0 && (<span className="inline-flex items-center justify-center h-5 min-w-5 px-1.5 rounded-full bg-ink-1/8 text-xs font-medium text-ink-1/60">
							{notes.length}
						</span>)}
				</div>
				<p className="text-sm text-ink-1/50 mt-0.5">
					Notes added by advisors who reported this client
				</p>
			</div>

			{/* Notes list */}
			<div className="flex-1  flex flex-col">
				{notes.length === 0 ? (<div className="flex flex-col items-center justify-center h-full gap-2 text-center">
						<div className="size-10 rounded-full bg-ink-1/6 flex items-center justify-center mb-1">
							<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-ink-1/30">
								<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
							</svg>
						</div>
						<p className="text-sm text-ink-1/40">
							No notes from the network yet.
						</p>
					</div>) : (<div className="flex flex-col gap-4">
						{notes.map((note, i) => (<NoteCard key={i} note={note}/>))}
					</div>)}
			</div>
		</div>);
}
function NoteCard({ note }) {
    const date = new Date(note.submittedAt);
    const formattedDate = date.toLocaleDateString("en-GB", {
        day: "numeric",
        month: "short",
        year: "numeric",
    });
    const initials = note.advisorName
        ? note.advisorName
            .split(" ")
            .map((w) => w[0])
            .join("")
            .slice(0, 2)
            .toUpperCase()
        : "?";
    return (<div className="rounded-lg border border-ink-1/8 bg-surface-1 p-4 flex flex-col gap-3">
			{/* Note text */}
			<p className="text-ink-1 leading-relaxed">{note.text}</p>

			{/* Advisor row */}
			<div className="flex items-center gap-2.5">
				{note.advisorAvatar ? (<img src={note.advisorAvatar} alt={note.advisorName} className="size-7 rounded-full object-cover shrink-0 ring-1 ring-ink-1/10"/>) : (<div className="size-7 rounded-full bg-ink-1/10 flex items-center justify-center shrink-0 text-xs font-semibold text-ink-1/50">
						{initials}
					</div>)}
				<div className="min-w-0">
					<p className="text-sm font-medium text-ink-1 truncate">
						{note.advisorName || "Anonymous"}
					</p>
					<p className="text-xs text-ink-1/40">{formattedDate}</p>
				</div>
			</div>
		</div>);
}
