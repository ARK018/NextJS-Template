import { NetworkMessages } from "#/components/network/NetworkMessages";

export function MessagesPage() {
    return (<div className="flex flex-col">
			<header className="px-10 pt-10 pb-6 bg-surface-1">
				<h1 className="text-2xl font-bold text-ink-1">Messages</h1>
				<p className="text-sm text-ink-3 mt-1">
					Direct messages with other advisors
				</p>
			</header>

			<div className="flex flex-col gap-4 px-10 py-6">
				<div className="bg-surface-1 border border-line rounded-xl px-6 py-5">
					<NetworkMessages />
				</div>
			</div>
		</div>);
}
