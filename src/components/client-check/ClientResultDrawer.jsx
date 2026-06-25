import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { Drawer } from "vaul";
import { IconChevronDown } from "#/components/Icons";
import { AuditThread } from "./AuditThread";
import { ClientSummaryCard } from "./ClientSummaryCard";
import { ClientTabs } from "./ClientTabs";
import { CommunityNotesSkeleton } from "./CommunityNotesSkeleton";
import { RiskBreakdownSkeleton } from "./RiskBreakdownSkeleton";
import { ScoreComputingAnimation } from "./ScoreComputingAnimation";
const REVEAL_DELAY = 3000;
export function ClientResultDrawer({ open, onOpenChange, result, isLoading, searchedEmail, children, }) {
    const [revealed, setRevealed] = useState(false);
    // When result arrives, hold the loading state for REVEAL_DELAY ms
    useEffect(() => {
        if (!result) {
            setRevealed(false);
            return;
        }
        const timer = setTimeout(() => setRevealed(true), REVEAL_DELAY);
        return () => clearTimeout(timer);
    }, [result]);
    // Reset when drawer closes
    useEffect(() => {
        if (!open)
            setRevealed(false);
    }, [open]);
    const showLoading = isLoading || (result && !revealed);
    return (<Drawer.Root open={open} onOpenChange={onOpenChange} snapPoints={[0.95]} shouldScaleBackground setBackgroundColorOnScale={false}>
			{children}

			<Drawer.Portal>
				<Drawer.Overlay className="fixed inset-0 bg-black/60"/>
				<Drawer.Content className="fixed bottom-0 left-0 right-0 flex flex-col bg-surface-1 rounded-t-2xl outline-none h-full shadow-2xl">
					{/* Back button */}
					<button type="button" aria-label="Go back" onClick={() => onOpenChange(false)} className="absolute left-4 top-4 z-10 size-10 flex items-center justify-center rounded-full bg-ink-1/6 hover:bg-ink-1/10 transition-colors">
						<IconChevronDown className="size-5"/>
					</button>

					{/* Two-column layout */}
					<div className="flex flex-1 overflow-hidden min-h-0">
						{/* Main scrollable content */}
						<div className="flex-1 overflow-y-auto pb-12">
							<AnimatePresence mode="wait">
								{showLoading ? (<motion.div key="loading" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }} className="flex flex-col gap-6 max-w-[768px] mx-auto px-12 py-12">
										{/* Name + email skeleton — matches ClientSummaryCard header */}
										<div className="flex flex-col gap-12">
											<div className="flex flex-col gap-1">
												<div className="h-8 w-48 rounded bg-ink-1/8 animate-pulse"/>
												<div className="h-5 w-36 rounded bg-ink-1/8 animate-pulse"/>
											</div>
											<ScoreComputingAnimation />
										</div>
										<RiskBreakdownSkeleton />
									</motion.div>) : result && revealed ? (<motion.div key="result" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35, ease: "easeOut" }} className="flex flex-col gap-6 max-w-[768px] mx-auto px-12 py-12">
										<ClientSummaryCard result={result}/>
										<ClientTabs result={result}/>
									</motion.div>) : searchedEmail ? (<motion.div key="empty" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex flex-col gap-2 px-8 pt-6">
										<p className="text-ink-1 font-medium">
											No records found for
										</p>
										<p className="text-ink-1/60 text-sm">{searchedEmail}</p>
									</motion.div>) : null}
							</AnimatePresence>
						</div>

						{/* Community Notes aside */}
						{showLoading ? (<aside className="w-full max-w-100 rounded-r-2xl bg-surface-2 shrink-0 border-l border-ink-1/8 overflow-y-auto pb-12">
								<CommunityNotesSkeleton />
							</aside>) : result && revealed ? (<aside className="w-full max-w-100 rounded-r-2xl bg-surface-2 shrink-0 border-l border-ink-1/8 overflow-hidden">
								<AuditThread clientEmail={result.email}/>
							</aside>) : null}
					</div>
				</Drawer.Content>
			</Drawer.Portal>
		</Drawer.Root>);
}
