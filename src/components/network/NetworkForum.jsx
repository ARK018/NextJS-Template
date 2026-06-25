import { useState } from "react";
import { FORUM_TAGS } from "#/data/forum";
import { useForumPosts, useAddForumPost, useAddReply } from "#/hooks/useForum";
export function NetworkForum() {
    const [search, setSearch] = useState("");
    const [activeTag, setActiveTag] = useState("");
    const [showNewPost, setShowNewPost] = useState(false);
    const { data: posts = [], isLoading } = useForumPosts({
        search: search || undefined,
        tag: activeTag || undefined,
    });
    return (<div className="flex flex-col gap-5">
			{/* Header */}
			<div className="flex items-center justify-between">
				<div className="flex flex-col gap-0.5">
					<p className="text-base font-semibold text-ink-1">
						Forum & Experiences
					</p>
					<p className="text-sm text-ink-3">
						Share advice, experiences and learn from the network
					</p>
				</div>
				<button type="button" onClick={() => setShowNewPost(true)} className="rounded-lg bg-ink-1 px-4 py-2 text-sm font-medium text-surface-1 hover:bg-ink-1/90 transition-colors">
					New Post
				</button>
			</div>

			{/* Search */}
			<input type="text" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search posts by topic, content, or tag..." className="rounded-lg border border-ink-1/12 bg-surface-1 px-4 py-2.5 text-sm text-ink-1 placeholder:text-ink-1/30 focus:outline-none focus:ring-1 focus:ring-ink-1/20"/>

			{/* Tag filters */}
			<div className="flex flex-wrap gap-2">
				<button type="button" onClick={() => setActiveTag("")} className={`rounded-full px-3 py-1 text-xs font-medium transition-colors ${activeTag === ""
            ? "bg-ink-1 text-surface-1"
            : "bg-ink-1/6 text-ink-1/60 hover:bg-ink-1/10"}`}>
					All
				</button>
				{FORUM_TAGS.map((tag) => (<button key={tag} type="button" onClick={() => setActiveTag(activeTag === tag ? "" : tag)} className={`rounded-full px-3 py-1 text-xs font-medium transition-colors ${activeTag === tag
                ? "bg-ink-1 text-surface-1"
                : "bg-ink-1/6 text-ink-1/60 hover:bg-ink-1/10"}`}>
						{tag}
					</button>))}
			</div>

			{/* Posts */}
			{isLoading ? (<ForumSkeleton />) : posts.length === 0 ? (<div className="text-center py-12 text-sm text-ink-1/40">
					{search || activeTag
                ? "No posts match your search."
                : "No posts yet. Be the first to share!"}
				</div>) : (<div className="flex flex-col gap-3">
					{posts.map((post) => (<PostCard key={post.id} post={post}/>))}
				</div>)}

			{showNewPost && <NewPostForm onClose={() => setShowNewPost(false)}/>}
		</div>);
}
function PostCard({ post }) {
    const [expanded, setExpanded] = useState(false);
    const [replyText, setReplyText] = useState("");
    const addReply = useAddReply();
    const date = new Date(post.createdAt).toLocaleDateString("en-GB", {
        day: "numeric",
        month: "short",
        year: "numeric",
    });
    const initials = post.advisorName
        .split(" ")
        .map((w) => w[0])
        .join("")
        .slice(0, 2)
        .toUpperCase();
    function handleReply() {
        const trimmed = replyText.trim();
        if (!trimmed)
            return;
        addReply.mutate({
            postId: post.id,
            advisorId: "1",
            advisorName: "Dr. Thomas Muller",
            advisorAvatar: "",
            text: trimmed,
        });
        setReplyText("");
    }
    return (<div className="rounded-xl border border-ink-1/8 bg-surface-1 overflow-hidden">
			{/* Post header */}
			<button type="button" onClick={() => setExpanded(!expanded)} className="w-full p-4 text-left hover:bg-ink-1/2 transition-colors">
				<div className="flex items-start justify-between gap-3">
					<div className="flex-1 min-w-0">
						<h3 className="text-sm font-semibold text-ink-1 leading-snug">
							{post.title}
						</h3>
						{!expanded && (<p className="text-xs text-ink-1/50 mt-1 line-clamp-2">
								{post.content}
							</p>)}
					</div>
					<div className="flex items-center gap-2 shrink-0">
						{post.replies.length > 0 && (<span className="inline-flex items-center gap-1 text-xs text-ink-1/40">
								<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
									<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
								</svg>
								{post.replies.length}
							</span>)}
						<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={`text-ink-1/30 transition-transform ${expanded ? "rotate-180" : ""}`}>
							<polyline points="6 9 12 15 18 9"/>
						</svg>
					</div>
				</div>

				{/* Meta row */}
				<div className="flex items-center gap-3 mt-2">
					<div className="flex items-center gap-1.5">
						<div className="size-5 rounded-full bg-ink-1/10 flex items-center justify-center text-[9px] font-semibold text-ink-1/50">
							{initials}
						</div>
						<span className="text-xs text-ink-1/50">
							{post.advisorName}
						</span>
					</div>
					<span className="text-xs text-ink-1/30">{date}</span>
					<div className="flex gap-1.5 ml-auto">
						{post.tags.map((tag) => (<span key={tag} className="text-[10px] px-1.5 py-0.5 rounded-full bg-ink-1/6 text-ink-1/50">
								{tag}
							</span>))}
					</div>
				</div>
			</button>

			{/* Expanded content */}
			{expanded && (<div className="border-t border-ink-1/8">
					{/* Full content */}
					<div className="px-4 py-3">
						<p className="text-sm text-ink-1 leading-relaxed">
							{post.content}
						</p>
					</div>

					{/* Replies */}
					{post.replies.length > 0 && (<div className="border-t border-ink-1/6 px-4 py-3 flex flex-col gap-3">
							<p className="text-xs font-medium text-ink-1/50">
								{post.replies.length} repl{post.replies.length === 1 ? "y" : "ies"}
							</p>
							{post.replies.map((reply) => {
                    const rDate = new Date(reply.createdAt).toLocaleDateString("en-GB", { day: "numeric", month: "short" });
                    const rInitials = reply.advisorName
                        .split(" ")
                        .map((w) => w[0])
                        .join("")
                        .slice(0, 2)
                        .toUpperCase();
                    return (<div key={reply.id} className="flex gap-2.5 pl-2 border-l-2 border-ink-1/8">
										<div className="size-6 rounded-full bg-ink-1/10 flex items-center justify-center shrink-0 text-[9px] font-semibold text-ink-1/50">
											{rInitials}
										</div>
										<div className="flex-1 min-w-0">
											<div className="flex items-center gap-2">
												<span className="text-xs font-medium text-ink-1">
													{reply.advisorName}
												</span>
												<span className="text-[10px] text-ink-1/30">
													{rDate}
												</span>
											</div>
											<p className="text-sm text-ink-1/80 mt-0.5">
												{reply.text}
											</p>
										</div>
									</div>);
                })}
						</div>)}

					{/* Reply input */}
					<div className="border-t border-ink-1/6 px-4 py-3 flex gap-2">
						<input type="text" value={replyText} onChange={(e) => setReplyText(e.target.value)} onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault();
                    handleReply();
                }
            }} placeholder="Write a reply..." className="flex-1 rounded-lg border border-ink-1/12 bg-surface-1 px-3 py-1.5 text-sm text-ink-1 placeholder:text-ink-1/30 focus:outline-none focus:ring-1 focus:ring-ink-1/20"/>
						<button type="button" onClick={handleReply} disabled={!replyText.trim() || addReply.isPending} className="shrink-0 rounded-lg bg-ink-1 px-3 py-1.5 text-xs font-medium text-surface-1 disabled:opacity-40 hover:bg-ink-1/90 transition-colors">
							Reply
						</button>
					</div>
				</div>)}
		</div>);
}
function NewPostForm({ onClose }) {
    const addPost = useAddForumPost();
    const [title, setTitle] = useState("");
    const [content, setContent] = useState("");
    const [selectedTags, setSelectedTags] = useState([]);
    function toggleTag(tag) {
        setSelectedTags((prev) => prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]);
    }
    function handleSubmit(e) {
        e.preventDefault();
        if (!title.trim() || !content.trim())
            return;
        addPost.mutate({
            advisorId: "1",
            advisorName: "Dr. Thomas Muller",
            advisorAvatar: "",
            title: title.trim(),
            content: content.trim(),
            tags: selectedTags,
        }, { onSuccess: () => onClose() });
    }
    return (<div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
			<div className="bg-surface-1 rounded-2xl p-6 w-full max-w-lg shadow-2xl">
				<h3 className="text-lg font-semibold text-ink-1 mb-4">New Post</h3>
				<form onSubmit={handleSubmit} className="flex flex-col gap-4">
					<div className="flex flex-col gap-1.5">
						<label className="text-xs font-medium text-ink-1/60">
							Title
						</label>
						<input type="text" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="What's your topic?" className="rounded-lg border border-ink-1/12 bg-surface-1 px-3 py-2 text-sm text-ink-1 placeholder:text-ink-1/30 focus:outline-none focus:ring-1 focus:ring-ink-1/20" required/>
					</div>

					<div className="flex flex-col gap-1.5">
						<label className="text-xs font-medium text-ink-1/60">
							Content
						</label>
						<textarea value={content} onChange={(e) => setContent(e.target.value)} placeholder="Share your experience, question, or advice..." rows={4} className="rounded-lg border border-ink-1/12 bg-surface-1 px-3 py-2 text-sm text-ink-1 placeholder:text-ink-1/30 resize-none focus:outline-none focus:ring-1 focus:ring-ink-1/20" required/>
					</div>

					<div className="flex flex-col gap-1.5">
						<label className="text-xs font-medium text-ink-1/60">
							Tags
						</label>
						<div className="flex flex-wrap gap-1.5">
							{FORUM_TAGS.map((tag) => (<button key={tag} type="button" onClick={() => toggleTag(tag)} className={`rounded-full px-2.5 py-1 text-xs font-medium transition-colors ${selectedTags.includes(tag)
                ? "bg-ink-1 text-surface-1"
                : "bg-ink-1/6 text-ink-1/60 hover:bg-ink-1/10"}`}>
									{tag}
								</button>))}
						</div>
					</div>

					<div className="flex gap-2 justify-end pt-2">
						<button type="button" onClick={onClose} className="rounded-lg px-4 py-2 text-sm font-medium text-ink-1/60 hover:bg-ink-1/6 transition-colors">
							Cancel
						</button>
						<button type="submit" disabled={!title.trim() || !content.trim() || addPost.isPending} className="rounded-lg bg-ink-1 px-4 py-2 text-sm font-medium text-surface-1 hover:bg-ink-1/90 transition-colors disabled:opacity-40">
							{addPost.isPending ? "Posting..." : "Post"}
						</button>
					</div>
				</form>
			</div>
		</div>);
}
function ForumSkeleton() {
    return (<div className="flex flex-col gap-3">
			{Array.from({ length: 4 }, (_, i) => (<div key={i} className="rounded-xl border border-ink-1/8 bg-surface-1 p-4 flex flex-col gap-2">
					<div className="h-4 w-3/4 rounded bg-ink-1/8 animate-pulse"/>
					<div className="h-3 w-full rounded bg-ink-1/8 animate-pulse"/>
					<div className="h-3 w-2/3 rounded bg-ink-1/8 animate-pulse"/>
					<div className="flex gap-2 mt-1">
						<div className="h-5 w-5 rounded-full bg-ink-1/8 animate-pulse"/>
						<div className="h-3 w-20 rounded bg-ink-1/8 animate-pulse"/>
					</div>
				</div>))}
		</div>);
}
