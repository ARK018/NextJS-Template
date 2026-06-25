import { useEffect, useRef, useState } from "react";
import { useConversations, useMessages, useSendMessage, useMarkAsRead, } from "#/hooks/useMessages";
import { getAdvisors } from "#/data/network";
// For demo purposes, treat advisor "1" (Dr. Thomas Muller) as the current user
const CURRENT_ADVISOR_ID = "1";
const CURRENT_ADVISOR_NAME = "Dr. Thomas Muller";
export function NetworkMessages() {
    const { data: conversations = [], isLoading } = useConversations(CURRENT_ADVISOR_ID);
    const [selectedAdvisorId, setSelectedAdvisorId] = useState("");
    const [showNewMessage, setShowNewMessage] = useState(false);
    // Auto-select first conversation
    useEffect(() => {
        if (conversations.length > 0 && !selectedAdvisorId) {
            setSelectedAdvisorId(conversations[0].advisorId);
        }
    }, [conversations, selectedAdvisorId]);
    const totalUnread = conversations.reduce((sum, c) => sum + c.unreadCount, 0);
    return (<div className="flex flex-col gap-5">
			<div className="flex items-center justify-between">
				<div className="flex flex-col gap-0.5">
					<div className="flex items-center gap-2">
						<p className="text-base font-semibold text-ink-1">Messages</p>
						{totalUnread > 0 && (<span className="inline-flex items-center justify-center h-5 min-w-5 px-1.5 rounded-full bg-red-500 text-xs font-medium text-white">
								{totalUnread}
							</span>)}
					</div>
					<p className="text-sm text-ink-3">
						Direct messages with other advisors
					</p>
				</div>
				<button type="button" onClick={() => setShowNewMessage(true)} className="rounded-lg bg-ink-1 px-4 py-2 text-sm font-medium text-surface-1 hover:bg-ink-1/90 transition-colors">
					New Message
				</button>
			</div>

			{isLoading ? (<MessagesSkeleton />) : (<div className="flex rounded-xl border border-ink-1/8 bg-surface-1 overflow-hidden min-h-[480px]">
					{/* Conversation list */}
					<div className="w-72 shrink-0 border-r border-ink-1/8 overflow-y-auto">
						{conversations.length === 0 ? (<div className="p-6 text-center text-sm text-ink-1/40">
								No conversations yet.
							</div>) : (conversations.map((conv) => (<ConversationItem key={conv.advisorId} conversation={conv} selected={selectedAdvisorId === conv.advisorId} onClick={() => setSelectedAdvisorId(conv.advisorId)}/>)))}
					</div>

					{/* Message thread */}
					<div className="flex-1 flex flex-col">
						{selectedAdvisorId ? (<MessageThread otherAdvisorId={selectedAdvisorId}/>) : (<div className="flex-1 flex items-center justify-center text-sm text-ink-1/40">
								Select a conversation
							</div>)}
					</div>
				</div>)}

			{showNewMessage && (<NewMessageModal onClose={() => setShowNewMessage(false)} onSelectAdvisor={(id) => {
                setSelectedAdvisorId(id);
                setShowNewMessage(false);
            }} existingConversationIds={conversations.map((c) => c.advisorId)}/>)}
		</div>);
}
function ConversationItem({ conversation, selected, onClick, }) {
    const initials = conversation.advisorName
        .split(" ")
        .map((w) => w[0])
        .join("")
        .slice(0, 2)
        .toUpperCase();
    const timeAgo = formatTimeAgo(conversation.lastMessageAt);
    return (<button type="button" onClick={onClick} className={`w-full px-4 py-3 flex gap-3 text-left transition-colors ${selected ? "bg-ink-1/6" : "hover:bg-ink-1/3"}`}>
			<div className="size-9 rounded-full bg-ink-1/10 flex items-center justify-center shrink-0 text-xs font-semibold text-ink-1/50">
				{initials}
			</div>
			<div className="flex-1 min-w-0">
				<div className="flex items-center justify-between">
					<p className="text-sm font-medium text-ink-1 truncate">
						{conversation.advisorName}
					</p>
					<span className="text-[10px] text-ink-1/40 shrink-0 ml-2">
						{timeAgo}
					</span>
				</div>
				<div className="flex items-center justify-between mt-0.5">
					<p className="text-xs text-ink-1/50 truncate">
						{conversation.lastMessage}
					</p>
					{conversation.unreadCount > 0 && (<span className="ml-2 shrink-0 inline-flex items-center justify-center h-4 min-w-4 px-1 rounded-full bg-red-500 text-[10px] font-medium text-white">
							{conversation.unreadCount}
						</span>)}
				</div>
			</div>
		</button>);
}
function MessageThread({ otherAdvisorId }) {
    const { data: messages = [] } = useMessages(CURRENT_ADVISOR_ID, otherAdvisorId);
    const sendMsg = useSendMessage();
    const markRead = useMarkAsRead();
    const [text, setText] = useState("");
    const scrollRef = useRef(null);
    // Mark as read when viewing
    useEffect(() => {
        if (otherAdvisorId) {
            markRead.mutate({
                advisorId: CURRENT_ADVISOR_ID,
                otherAdvisorId,
            });
        }
    }, [otherAdvisorId, messages.length]);
    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
    }, [messages]);
    function handleSend() {
        const trimmed = text.trim();
        if (!trimmed)
            return;
        const advisors = getAdvisors();
        const other = advisors.find((a) => a.id === otherAdvisorId);
        sendMsg.mutate({
            fromAdvisorId: CURRENT_ADVISOR_ID,
            fromAdvisorName: CURRENT_ADVISOR_NAME,
            toAdvisorId: otherAdvisorId,
            toAdvisorName: other?.name ?? "Unknown",
            text: trimmed,
        });
        setText("");
    }
    const otherName = messages.find((m) => m.fromAdvisorId === otherAdvisorId)
        ?.fromAdvisorName ??
        messages.find((m) => m.toAdvisorId === otherAdvisorId)?.toAdvisorName ??
        "Advisor";
    return (<>
			{/* Thread header */}
			<div className="px-4 py-3 border-b border-ink-1/8 shrink-0">
				<p className="text-sm font-medium text-ink-1">{otherName}</p>
			</div>

			{/* Messages */}
			<div ref={scrollRef} className="flex-1 overflow-y-auto p-4 flex flex-col gap-2">
				{messages.map((msg) => (<MessageBubble key={msg.id} message={msg} isOwn={msg.fromAdvisorId === CURRENT_ADVISOR_ID}/>))}
			</div>

			{/* Input */}
			<div className="p-3 border-t border-ink-1/8 flex gap-2">
				<input type="text" value={text} onChange={(e) => setText(e.target.value)} onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                handleSend();
            }
        }} placeholder="Type a message..." className="flex-1 rounded-lg border border-ink-1/12 bg-surface-1 px-3 py-2 text-sm text-ink-1 placeholder:text-ink-1/30 focus:outline-none focus:ring-1 focus:ring-ink-1/20"/>
				<button type="button" onClick={handleSend} disabled={!text.trim() || sendMsg.isPending} className="shrink-0 rounded-lg bg-ink-1 px-3 py-2 text-sm font-medium text-surface-1 disabled:opacity-40 hover:bg-ink-1/90 transition-colors">
					Send
				</button>
			</div>
		</>);
}
function MessageBubble({ message, isOwn, }) {
    const time = new Date(message.createdAt).toLocaleTimeString("en-GB", {
        hour: "2-digit",
        minute: "2-digit",
    });
    return (<div className={`flex ${isOwn ? "justify-end" : "justify-start"}`}>
			<div className={`max-w-[75%] rounded-xl px-3.5 py-2.5 ${isOwn
            ? "bg-ink-1 text-surface-1"
            : "bg-ink-1/6 text-ink-1"}`}>
				<p className="text-sm leading-relaxed">{message.text}</p>
				<p className={`text-[10px] mt-1 ${isOwn ? "text-surface-1/50" : "text-ink-1/35"}`}>
					{time}
				</p>
			</div>
		</div>);
}
function NewMessageModal({ onClose, onSelectAdvisor, existingConversationIds, }) {
    const advisors = getAdvisors().filter((a) => a.id !== CURRENT_ADVISOR_ID);
    return (<div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
			<div className="bg-surface-1 rounded-2xl p-6 w-full max-w-sm shadow-2xl">
				<h3 className="text-lg font-semibold text-ink-1 mb-4">
					New Message
				</h3>
				<div className="flex flex-col gap-1 max-h-80 overflow-y-auto">
					{advisors.map((a) => {
            const hasConvo = existingConversationIds.includes(a.id);
            return (<button key={a.id} type="button" onClick={() => onSelectAdvisor(a.id)} className="flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-ink-1/6 transition-colors text-left">
								<div className="size-8 rounded-full bg-ink-1/10 flex items-center justify-center shrink-0 text-xs font-semibold text-ink-1/50">
									{a.name
                    .split(" ")
                    .map((w) => w[0])
                    .join("")
                    .slice(0, 2)
                    .toUpperCase()}
								</div>
								<div>
									<p className="text-sm font-medium text-ink-1">{a.name}</p>
									<p className="text-xs text-ink-1/50">
										{a.specialty} — {a.region}
									</p>
								</div>
								{hasConvo && (<span className="ml-auto text-[10px] text-ink-1/30">
										existing
									</span>)}
							</button>);
        })}
				</div>
				<div className="mt-4 flex justify-end">
					<button type="button" onClick={onClose} className="rounded-lg px-4 py-2 text-sm font-medium text-ink-1/60 hover:bg-ink-1/6 transition-colors">
						Cancel
					</button>
				</div>
			</div>
		</div>);
}
function formatTimeAgo(dateStr) {
    const diff = Date.now() - new Date(dateStr).getTime();
    const mins = Math.floor(diff / 60000);
    if (mins < 60)
        return `${mins}m`;
    const hours = Math.floor(mins / 60);
    if (hours < 24)
        return `${hours}h`;
    const days = Math.floor(hours / 24);
    if (days < 7)
        return `${days}d`;
    return new Date(dateStr).toLocaleDateString("en-GB", {
        day: "numeric",
        month: "short",
    });
}
function MessagesSkeleton() {
    return (<div className="flex rounded-xl border border-ink-1/8 bg-surface-1 overflow-hidden min-h-[480px]">
			<div className="w-72 shrink-0 border-r border-ink-1/8 p-3 flex flex-col gap-2">
				{Array.from({ length: 4 }, (_, i) => (<div key={i} className="flex gap-3 p-2">
						<div className="size-9 rounded-full bg-ink-1/8 animate-pulse shrink-0"/>
						<div className="flex-1 flex flex-col gap-1">
							<div className="h-3 w-24 rounded bg-ink-1/8 animate-pulse"/>
							<div className="h-2.5 w-36 rounded bg-ink-1/8 animate-pulse"/>
						</div>
					</div>))}
			</div>
			<div className="flex-1 flex items-center justify-center text-sm text-ink-1/40">
				Loading...
			</div>
		</div>);
}
