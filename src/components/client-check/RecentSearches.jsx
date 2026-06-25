import { IconClose } from "#/components/Icons";
export function RecentSearches({ recents, onSelect, onRemove }) {
    if (recents.length === 0)
        return null;
    return (<div className="flex flex-col gap-4 w-full">
			<p className="text-xs font-semibold uppercase tracking-wider text-ink-1/40">
				Recently Searched
			</p>
			<div className="flex flex-col">
				{recents.map((email, i) => (<div key={email} className={`group flex items-center justify-between py-3 ${i === 0
                ? "border-t border-b border-ink-1/8"
                : "border-b border-ink-1/8"}`}>
						<button type="button" onClick={() => onSelect(email)} className="flex-1 text-left text-base text-ink-1 hover:text-accent transition-colors">
							{email}
						</button>
						<button type="button" onClick={() => onRemove(email)} className="p-1.5 cursor-pointer hover:bg-ink-1/4 rounded-md text-ink-1/0 group-hover:text-ink-1/30 hover:text-ink-1/70 transition-colors" aria-label={`Remove ${email}`}>
							<IconClose width={24} height={24}/>
						</button>
					</div>))}
			</div>
		</div>);
}
