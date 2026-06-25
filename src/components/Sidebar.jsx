"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useSyncExternalStore } from "react";
import { getVerificationState, isVerified } from "#/lib/auth";
import { FeedbackDialog } from "./FeedbackDialog";
import { IconAlerts, IconCases, IconFeedback, IconHelp, IconInsights, IconLogo, IconNetwork, IconSettings, IconVerify, } from "./Icons";
import { SettingsDialog } from "./settings/SettingsDialog";
import { VerificationWizard } from "./VerificationWizard";
const navItems = [
    { label: "Insights", to: "/insights", icon: IconInsights },
    { label: "Cases", to: "/cases", icon: IconCases },
    { label: "Alerts", to: "/alerts", icon: IconAlerts },
];
const networkSubItems = [
    { label: "Directory", to: "/network/directory" },
    { label: "Client Sharing", to: "/network/client-sharing" },
    { label: "Messages", to: "/network/messages" },
];
const NAV_ITEM_CLASS = "flex items-center gap-3 p-2 rounded-md text-ink-1 hover:bg-ink-1/4 active:scale-98 transition-colors";
const subscribe = (cb) => {
    window.addEventListener("verification-changed", cb);
    return () => window.removeEventListener("verification-changed", cb);
};
export function Sidebar() {
    const [settingsOpen, setSettingsOpen] = useState(false);
    const [feedbackOpen, setFeedbackOpen] = useState(false);
    const [wizardOpen, setWizardOpen] = useState(false);
    const verified = useSyncExternalStore(subscribe, isVerified);
    const verificationStep = getVerificationState().step;
    const pathname = usePathname();

    return (<aside className="h-screen sticky top-0 flex flex-col bg-surface-3 border-r border-ink-1/6">
			{/* Logo */}
			<Link href="/insights" className="px-6 py-4">
				<IconLogo className="h-[22px] w-auto text-ink-1 flex-shrink-0"/>
			</Link>

			{/* Main nav */}
			<nav className="flex-1 px-4 mt-10 flex flex-col gap-0.5">
				{navItems.map(({ label, to, icon: Icon }) => {
					const isActive = pathname === to;
					return (
						<Link key={to} href={to} className={`${NAV_ITEM_CLASS} ${isActive ? "bg-ink-1/4" : ""}`}>
							<Icon className="size-5 shrink-0 text-ink-1/50"/>
							{label}
						</Link>
					);
				})}

				{/* Network section */}
				<div className="mt-4 flex flex-col gap-0.5">
					<div className="flex items-center gap-3 p-2">
						<IconNetwork className="size-5 shrink-0 text-ink-1/50"/>
						<span className="text-sm font-medium text-ink-1/50">Network</span>
					</div>
					{networkSubItems.map(({ label, to }) => {
						const isActive = pathname === to;
						return (
							<Link key={to} href={to} className={`${NAV_ITEM_CLASS} pl-10 ${isActive ? "bg-ink-1/4" : ""}`}>
								{label}
							</Link>
						);
					})}
				</div>
			</nav>

			{/* Get Verified card */}
			{!verified && (<div className="px-4">
					<button type="button" onClick={() => setWizardOpen(true)} className="w-full text-left p-3.5 rounded-xl bg-white border border-ink-1/8 hover:border-accent transition-colors group">
						<IconVerify className="size-6 mb-2.5 text-accent"/>
						<span className="text-sm font-semibold text-ink-1 block mb-0.5">
							Get verified
						</span>
						<p className="text-xs text-ink-2  mb-3">
							Unlock network insights and build trust with other advisors
						</p>
						{/* Progress bar */}
						<div className="flex items-center gap-2.5">
							<div className="flex-1 h-1.5 bg-ink-1/6 rounded-full overflow-hidden">
								<div className="h-full bg-accent rounded-full transition-all duration-300" style={{ width: `${(verificationStep / 2) * 100}%` }}/>
							</div>
							<span className="text-[11px] font-medium text-ink-3">
								{verificationStep}/2
							</span>
						</div>
					</button>
				</div>)}

			<VerificationWizard open={wizardOpen} onOpenChange={setWizardOpen} onComplete={() => { }}/>

			{/* Bottom nav */}
			<div className="px-4 py-4 flex flex-col gap-0.5">
				<button type="button" onClick={() => setFeedbackOpen(true)} className={`${NAV_ITEM_CLASS} w-full`}>
					<IconFeedback className="size-5 shrink-0 text-ink-1/50"/>
					Got Feedback?
				</button>
				<button type="button" onClick={() => setSettingsOpen(true)} className={`${NAV_ITEM_CLASS} w-full`}>
					<IconSettings className="size-5 shrink-0 text-ink-1/50"/>
					Settings
				</button>

				<SettingsDialog open={settingsOpen} onOpenChange={setSettingsOpen}/>
				<FeedbackDialog open={feedbackOpen} onOpenChange={setFeedbackOpen}/>
			</div>
		</aside>);
}
