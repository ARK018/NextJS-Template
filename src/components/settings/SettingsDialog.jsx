import { useState } from "react";
import { Checkbox } from "#/components/ui/checkbox";
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogHeader, DialogTitle, } from "#/components/ui/dialog";
import { Switch } from "#/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "#/components/ui/tabs";
import { useSettings } from "#/hooks/useSettings";
const TAB_LABELS = {
    risk: "Risk Thresholds",
    notifications: "Notifications",
    watchlist: "Watchlist Rules",
    network: "Network Visibility",
    integrations: "Integrations",
};
const TAB_ICONS = {
    risk: (<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" className="size-4 shrink-0">
			<path fillRule="evenodd" clipRule="evenodd" d="M9 20C10.7956 20 12.25 18.5456 12.25 16.75C12.25 14.9544 10.7956 13.5 9 13.5C7.20438 13.5 5.75 14.9544 5.75 16.75C5.75 18.5456 7.20438 20 9 20Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="square"/>
			<path fillRule="evenodd" clipRule="evenodd" d="M15 10.5C16.7956 10.5 18.25 9.04562 18.25 7.25C18.25 5.45438 16.7956 4 15 4C13.2044 4 11.75 5.45438 11.75 7.25C11.75 9.04562 13.2044 10.5 15 10.5Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="square"/>
			<path d="M11.5 7.25H3.75" stroke="currentColor" strokeWidth="1.5" strokeLinecap="square"/>
			<path d="M5.5 16.75H3.75" stroke="currentColor" strokeWidth="1.5" strokeLinecap="square"/>
			<path d="M20.25 7.25H18.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="square"/>
			<path d="M20.25 16.75H12.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="square"/>
		</svg>),
    notifications: (<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" className="size-4 shrink-0">
			<path d="M4.35988 9.38732C4.89728 5.58041 8.15531 2.75 12 2.75C15.8446 2.75 19.1026 5.58042 19.64 9.38732L20.2673 13.8307C20.5222 15.6364 19.1204 17.25 17.2967 17.25H6.70319C4.87955 17.25 3.47773 15.6364 3.73264 13.8307L4.35988 9.38732Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
			<path d="M16 17.25C16 19.4591 14.2091 21.25 12 21.25C9.79086 21.25 8 19.4591 8 17.25" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
		</svg>),
    watchlist: (<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" className="size-4 shrink-0">
			<path d="M7.54297 9.49775L8.66797 10.2478L10.5396 7.75224M13.808 9H16.308M13.75 15H16.25M7.54297 15.4989L8.66797 16.2489L10.5396 13.7534M7 20.5H17.5C19.1569 20.5 20.5 19.1569 20.5 17.5V7C20.5 5.34315 19.1569 4 17.5 4H7C5.34315 4 4 5.34315 4 7V17.5C4 19.1569 5.34315 20.5 7 20.5Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
		</svg>),
    network: (<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" className="size-4 shrink-0">
			<path d="M21.2742 10.685C16.4537 2.77174 7.54646 2.77164 2.72595 10.6849C2.23523 11.4904 2.23523 12.5094 2.72595 13.3149C7.54646 21.2282 16.4537 21.2283 21.2742 13.3151C21.7649 12.5095 21.7649 11.4905 21.2742 10.685Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
			<path d="M15.25 12C15.25 13.7949 13.7949 15.25 12 15.25C10.2051 15.25 8.75 13.7949 8.75 12C8.75 10.2051 10.2051 8.75 12 8.75C13.7949 8.75 15.25 10.2051 15.25 12Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
		</svg>),
    integrations: (<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" className="size-4 shrink-0">
			<path d="M3.75 5.75C3.75 4.64543 4.64543 3.75 5.75 3.75H8.25C9.35457 3.75 10.25 4.64543 10.25 5.75V8.25C10.25 9.35457 9.35457 10.25 8.25 10.25H5.75C4.64543 10.25 3.75 9.35457 3.75 8.25V5.75Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
			<path d="M3.75 15.75C3.75 14.6454 4.64543 13.75 5.75 13.75H8.25C9.35457 13.75 10.25 14.6454 10.25 15.75V18.25C10.25 19.3546 9.35457 20.25 8.25 20.25H5.75C4.64543 20.25 3.75 19.3546 3.75 18.25V15.75Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
			<path d="M13.75 17C13.75 15.2051 15.2051 13.75 17 13.75C18.7949 13.75 20.25 15.2051 20.25 17C20.25 18.7949 18.7949 20.25 17 20.25C15.2051 20.25 13.75 18.7949 13.75 17Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
			<path d="M13.75 5.75C13.75 4.64543 14.6454 3.75 15.75 3.75H18.25C19.3546 3.75 20.25 4.64543 20.25 5.75V8.25C20.25 9.35457 19.3546 10.25 18.25 10.25H15.75C14.6454 10.25 13.75 9.35457 13.75 8.25V5.75Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
		</svg>),
};
const WATCHLIST_PATTERNS = [
    { value: "serial-non-payer", label: "Serial Non-payer", color: "bg-red-500" },
    {
        value: "ghosts-after-delivery",
        label: "Ghosts after delivery",
        color: "bg-blue-500",
    },
    {
        value: "price-negotiator",
        label: "Price negotiator",
        color: "bg-purple-500",
    },
    { value: "scope-creep", label: "Scope creep", color: "bg-orange-500" },
    { value: "late-payer", label: "Slow / late payment", color: "bg-yellow-500" },
    {
        value: "consultation-shopping",
        label: "Consultation shopping",
        color: "bg-green-500",
    },
];
const DatevIcon = () => (<svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" className="size-full">
		<path fillRule="evenodd" clipRule="evenodd" d="M4.90747 35.1768H5.7873C7.1363 35.1768 8.2509 34.2969 8.30957 32.6545C8.3682 31.0708 7.48837 30.1323 6.19793 30.1323H4.90747V35.1768ZM3.32373 28.8418H6.31523C8.36826 28.8418 9.83463 30.3669 9.89333 32.7132C9.89333 34.8249 8.13373 36.4673 6.08063 36.4673H3.32376L3.32373 28.8418ZM23.443 28.8418H28.5462V30.1323H25.0854V31.8333H28.3116V33.1238H25.0854V35.2354H28.7222V36.4672H23.443V28.8418ZM13.2954 36.4673V35.2355H15.407L13.53 30.4256L11.2424 36.4673H9.6L12.5329 28.8419H14.5272L17.5187 36.4673L13.2954 36.4673ZM16.2282 30.1323V28.8418H22.7978V30.1323H20.3929V36.4673H18.6918V30.1323H16.2282ZM32.6521 28.8418V30.1323H34.5878L32.8281 34.7662L30.6578 28.8418H28.9568L31.9483 36.4673H33.7666L36.6995 28.8418H32.6521Z" fill="#039A9A"/>
		<path d="M3.30054 3.53247H36.5824V27.0763H3.30054V3.53247Z" fill="#90D033"/>
	</svg>);
const SlackIcon = () => (<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
		<g clipPath="url(#slack-clip)">
			<mask id="slack-mask" style={{ maskType: "luminance" }} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
				<path d="M24 0H0V24H24V0Z" fill="white"/>
			</mask>
			<g mask="url(#slack-mask)">
				<path d="M5.10937 15.1336C5.10937 16.508 3.9885 17.6306 2.61393 17.6306C1.23956 17.6306 0.117188 16.508 0.117188 15.1336C0.117188 13.7593 1.23975 12.6367 2.61412 12.6367H5.10956L5.10937 15.1336ZM6.36731 15.1336C6.36731 13.7593 7.48987 12.6367 8.86425 12.6367C10.2386 12.6367 11.3612 13.7591 11.3612 15.1336V21.3839C11.3612 22.7583 10.2388 23.8809 8.86425 23.8809C7.48987 23.8809 6.36731 22.7583 6.36731 21.3839V15.1336Z" fill="#DE1C59"/>
				<path d="M8.86425 5.10937C7.48987 5.10937 6.36731 3.9885 6.36731 2.61393C6.36731 1.23956 7.48987 0.117188 8.86425 0.117188C10.2386 0.117188 11.3612 1.23975 11.3612 2.61412V5.10956L8.86425 5.10937ZM8.86425 6.36731C10.2386 6.36731 11.3612 7.48987 11.3612 8.86425C11.3612 10.2386 10.2388 11.3612 8.86425 11.3612H2.61393C1.23956 11.3612 0.117188 10.2388 0.117188 8.86425C0.117188 7.48987 1.23975 6.36731 2.61412 6.36731H8.86425Z" fill="#35C5F0"/>
				<path d="M18.8925 8.86425C18.8925 7.48987 20.0133 6.36731 21.3879 6.36731C22.7623 6.36731 23.8848 7.48987 23.8848 8.86425C23.8848 10.2386 22.7623 11.3612 21.3879 11.3612H18.8925V8.86425ZM17.6345 8.86425C17.6345 10.2386 16.512 11.3612 15.1376 11.3612C13.7632 11.3612 12.6406 10.2388 12.6406 8.86425V2.61393C12.6406 1.23956 13.763 0.117188 15.1376 0.117188C16.512 0.117188 17.6345 1.23975 17.6345 2.61412V8.86425Z" fill="#2EB57D"/>
				<path d="M15.1376 18.8885C16.512 18.8885 17.6345 20.0094 17.6345 21.3839C17.6345 22.7583 16.512 23.8809 15.1376 23.8809C13.7632 23.8809 12.6406 22.7583 12.6406 21.3839V18.8885H15.1376ZM15.1376 17.6306C13.7632 17.6306 12.6406 16.508 12.6406 15.1336C12.6406 13.7593 13.763 12.6367 15.1376 12.6367H21.3879C22.7623 12.6367 23.8848 13.7591 23.8848 15.1336C23.8848 16.508 22.7623 17.6306 21.3879 17.6306H15.1376Z" fill="#EBB02E"/>
			</g>
		</g>
		<defs>
			<clipPath id="slack-clip">
				<rect width="24" height="24" fill="white"/>
			</clipPath>
		</defs>
	</svg>);
const EmailIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" className="size-5">
		<path d="M21.9844 7.41638C21.8156 5.50159 20.2077 4 18.249 4H5.74903C3.7904 4 2.18248 5.50159 2.01367 7.41637C4.58491 9.94212 8.11004 11.5 11.999 11.5C15.888 11.5 19.4132 9.94212 21.9844 7.41638Z" fill="currentColor"/>
		<path d="M22 9.4187C19.2802 11.6564 15.797 13 12 13C8.20301 13 4.71984 11.6564 2 9.4187V16.25C2 18.3211 3.67893 20 5.75 20H18.25C20.3211 20 22 18.3211 22 16.25V9.4187Z" fill="currentColor"/>
	</svg>);
const SteuerIcon = () => (<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="size-5">
		<path d="M18.4604 2.00906C18.9838 2.01125 21.7903 1.96763 22.0856 2.05434C22.2964 2.53024 20.3739 8.43867 20.1144 9.29435L18.5246 14.6304C17.9859 16.4489 17.5507 18.2926 16.927 20.0876C16.575 21.1009 15.8503 21.7976 14.768 21.9386L14.7529 21.9415C14.4706 21.9946 11.2951 22.0396 11.1566 21.9446C11.136 21.6406 11.928 19.2609 12.0474 18.8454L15.492 6.91127C15.7792 5.9338 16.0309 4.95094 16.3124 3.97291C16.6121 2.9317 17.3461 2.13253 18.4604 2.00906Z" fill="#C75500" fillOpacity="0.980392"/>
		<path d="M4.88131 8.56055C5.23898 8.57397 6.00634 8.83162 6.24726 9.08849C6.93348 9.82019 7.16347 10.9695 7.47734 11.8866L8.8457 15.7612C8.98285 16.1567 10.1007 19.346 10.0975 19.4387C10.0341 19.5827 10.0026 19.5769 9.83952 19.5399C9.70224 19.4339 7.47967 19.4168 7.31563 19.5489C7.1799 19.5852 7.04017 19.6044 6.89966 19.6059C6.52095 19.6067 5.78354 19.2356 5.55837 18.952C5.07069 18.3379 4.817 17.2862 4.55074 16.5513C3.97422 14.9919 3.4255 13.4225 2.90482 11.8436C2.59404 10.9275 2.24411 10.0123 1.92133 9.09886C1.89207 9.01605 1.89035 8.75844 1.89065 8.66147C2.18207 8.70798 4.41049 8.69008 4.7695 8.65992C4.18481 8.5935 3.48 8.66612 2.97262 8.59014C3.25871 8.58554 4.72282 8.61054 4.88131 8.56055Z" fill="black" fillOpacity="0.376471"/>
	</svg>);
const INTEGRATIONS = [
    {
        id: "datev",
        name: "DATEV",
        description: "Import client data and cross-reference with your existing records",
        bgColor: "bg-white border border-line",
        icon: <DatevIcon />,
        available: true,
    },
    {
        id: "lexware",
        name: "Lexware",
        description: "Sync invoicing data to auto-detect unpaid cases",
        initials: "L",
        bgColor: "bg-blue-600",
        available: true,
    },
    {
        id: "slack",
        name: "Slack",
        description: "Receive real-time alerts in your Slack workspace",
        bgColor: "bg-white border border-line",
        icon: <SlackIcon />,
        available: true,
    },
    {
        id: "email-imap",
        name: "Email (IMAP)",
        description: "Auto-detect client inquiries and match against the network",
        bgColor: "bg-surface-2 border border-line",
        icon: <EmailIcon />,
        available: true,
    },
    {
        id: "sv-api",
        name: "Steuerberaterverband API",
        description: "Verify advisor credentials through the professional association",
        bgColor: "bg-surface-2 border border-line",
        icon: <SteuerIcon />,
        available: true,
    },
];
export function SettingsDialog({ open, onOpenChange }) {
    const [settings, updateSettings] = useSettings();
    const [activeTab, setActiveTab] = useState("risk");
    return (<Dialog open={open} onOpenChange={onOpenChange}>
			<DialogContent className="w-full max-w-[960px] min-h-[640px] overflow-y-auto rounded-xl p-0">
				<div className="relative px-16 pt-8">
					<DialogHeader className="mb-3">
						<DialogTitle>Settings</DialogTitle>
						<DialogDescription className="text-base text-ink-3 mt-1">
							Configure how TaxCheck works for your practice.
						</DialogDescription>
					</DialogHeader>
					<DialogClose className="absolute top-3 right-3 p-2 rounded-lg text-ink-3 hover:text-ink-1 hover:bg-surface-2 transition-colors outline-none focus-visible:outline-none">
						<svg className="size-5" viewBox="0 0 24 24" fill="none">
							<path d="M18 6L6 18M6 6l12 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
						</svg>
					</DialogClose>
				</div>

				<Tabs value={activeTab} onValueChange={(v) => setActiveTab(v)}>
					<div className="border-b border-line">
						<TabsList className="px-16 w-full justify-start gap-10 bg-transparent rounded-none h-auto pb-0 mb-0">
							{[
            "risk",
            "notifications",
            "watchlist",
            "network",
            "integrations",
        ].map((tab) => (<TabsTrigger key={tab} value={tab} className="rounded-none border-b-2 border-transparent data-[state=active]:border-accent data-[state=active]:text-accent bg-transparent px-0 pb-3 text-sm font-normal text-ink-3 hover:text-ink-1 flex items-center gap-1.5 whitespace-nowrap">
									{TAB_ICONS[tab]}
									{TAB_LABELS[tab]}
								</TabsTrigger>))}
						</TabsList>
					</div>

					<div className="px-16">
						{/* Risk Thresholds */}
						<TabsContent value="risk" className="px-0 py-8 space-y-6">
							<div className="space-y-3">
								<div>
									<p className="font-semibold text-ink-1">
										Client Risk Scoring
									</p>
									<p className="text-sm text-ink-3 mt-0.5">
										Set the score at which a client triggers a warning.
									</p>
								</div>
								<div className="space-y-1.5">
									<div className="relative h-12 rounded-lg bg-accent/8 overflow-hidden">
										<div className="absolute inset-y-0 left-0 bg-accent/16 rounded-lg transition-[width]" style={{
            width: `${((settings.riskThreshold - 20) / 70) * 100}%`,
        }}/>
										<div className="absolute inset-0 flex items-center justify-between px-4 pointer-events-none">
											<span className="text-sm font-medium text-ink-1">
												Risk threshold
											</span>
											<span className="text-sm font-medium text-ink-1 tabular-nums">
												{settings.riskThreshold}
											</span>
										</div>
										<input type="range" min={20} max={90} step={1} value={settings.riskThreshold} onChange={(e) => updateSettings({
            riskThreshold: Number(e.target.value),
        })} className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"/>
									</div>
									<div className="flex justify-between text-xs text-ink-3 px-1">
										<span>More cautious (20)</span>
										<span>Less cautious (90)</span>
									</div>
								</div>
							</div>

							<div className="flex items-center justify-between py-4 border-t border-b border-line">
								<div>
									<p className="font-medium text-ink-1">
										Auto-flag repeat clients
									</p>
									<p className="text-sm text-ink-3">
										Automatically flag clients appearing in 3+ cases across the
										network
									</p>
								</div>
								<Switch checked={settings.autoFlagRepeatClients} onCheckedChange={(v) => updateSettings({ autoFlagRepeatClients: v })}/>
							</div>
						</TabsContent>

						{/* Notifications */}
						<TabsContent value="notifications" className="px-0 py-8 space-y-6">
							<div className="divide-y divide-line">
								{[
            {
                key: "alerts",
                label: "Alert notifications",
                description: "Get emailed when high-priority alerts are triggered",
            },
            {
                key: "highRisk",
                label: "High-risk client matches",
                description: "Notified when a checked client's risk score changes significantly",
            },
            {
                key: "weeklyDigest",
                label: "Weekly network digest",
                description: "Summary of new cases, flagged clients, and network growth",
            },
            {
                key: "networkActivity",
                label: "Network activity",
                description: "Updates when advisors in your region submit new cases",
            },
        ].map(({ key, label, description }) => (<div key={key} className="flex items-center justify-between py-4 first:pt-0">
										<div>
											<p className="font-medium text-ink-1">{label}</p>
											<p className="text-sm text-ink-3">{description}</p>
										</div>
										<Switch checked={settings.notifications[key]} onCheckedChange={(v) => updateSettings({
                notifications: {
                    ...settings.notifications,
                    [key]: v,
                },
            })}/>
									</div>))}
							</div>
						</TabsContent>

						{/* Watchlist Rules */}
						<TabsContent value="watchlist" className="px-0 py-8 space-y-6">
							<div>
								<p className="font-semibold text-ink-1">Watchlist Patterns</p>
								<p className="text-sm text-ink-3 mt-1">
									Choose patterns to watch. You'll be alerted when new cases
									match.
								</p>
							</div>

							<div className="grid grid-cols-2 gap-6">
								{WATCHLIST_PATTERNS.map(({ value, label, color }) => {
            const checked = settings.watchlistPatterns.includes(value);
            return (<label key={value} className={`flex items-center justify-between p-4 rounded-lg cursor-pointer transition-colors ${checked
                    ? " bg-accent/8"
                    : "border-transparent bg-ink-1/4 hover:bg-ink-1/8"}`}>
											<div className="flex items-center gap-3">
												<span className={`size-2.5 rounded-full shrink-0 ${color}`}/>
												<p className="font-medium text-ink-1">{label}</p>
											</div>
											<Checkbox checked={checked} onCheckedChange={() => {
                    const next = checked
                        ? settings.watchlistPatterns.filter((p) => p !== value)
                        : [...settings.watchlistPatterns, value];
                    updateSettings({ watchlistPatterns: next });
                }}/>
										</label>);
        })}
							</div>

							<div className="flex items-center justify-between pt-6 border-t border-line">
								<div>
									<p className="font-semibold text-ink-1">Auto-Watch Rules</p>
									<p className="text-sm text-ink-3 mt-0.5">
										Automatically watch any client you search via Client Check
									</p>
								</div>
								<Switch checked={settings.autoWatchClients} onCheckedChange={(v) => updateSettings({ autoWatchClients: v })}/>
							</div>
						</TabsContent>

						{/* Network Visibility */}
						<TabsContent value="network" className="px-0 py-8 space-y-6">
							<div>
								<p className="font-semibold text-ink-1">
									Your Presence in the Network
								</p>
								<p className="text-sm text-ink-3 mt-1">
									Control your visibility to other advisors. Case anonymity is
									always preserved.
								</p>
							</div>

							<div className="divide-y divide-line">
								{[
            {
                key: "showInDirectory",
                label: "Show me in the advisor directory",
                description: "Other advisors can see you as a network member",
            },
            {
                key: "displaySpecialty",
                label: "Display my specialty",
                description: "Your tax specialization is visible in the directory",
            },
            {
                key: "displayRegion",
                label: "Display my region",
                description: "Your city and country are visible in the directory",
            },
        ].map(({ key, label, description }) => (<div key={key} className="flex items-center justify-between py-4 first:pt-0">
										<div>
											<p className="font-medium text-ink-1">{label}</p>
											<p className="text-sm text-ink-3">{description}</p>
										</div>
										<Switch checked={settings.networkVisibility[key]} onCheckedChange={(v) => updateSettings({
                networkVisibility: {
                    ...settings.networkVisibility,
                    [key]: v,
                },
            })}/>
									</div>))}
							</div>
						</TabsContent>

						{/* Integrations */}
						<TabsContent value="integrations" className="px-0 py-8 space-y-6">
							<div className="divide-y divide-line">
								{INTEGRATIONS.map(({ id, name, description, initials, bgColor, icon, available, }) => {
            const connected = settings.connectedIntegrations.includes(id);
            return (<div key={id} className="flex items-center gap-4 py-4">
												<div className={`size-10 rounded-lg ${bgColor} flex items-center justify-center shrink-0 overflow-hidden`}>
													{icon ?? (<span className="text-white text-xs font-semibold">
															{initials}
														</span>)}
												</div>
												<div className="flex-1 min-w-0">
													<p className="font-medium text-ink-1">{name}</p>
													<p className="text-sm text-ink-3">{description}</p>
												</div>
												{available ? (<button type="button" onClick={() => {
                        const next = connected
                            ? settings.connectedIntegrations.filter((i) => i !== id)
                            : [...settings.connectedIntegrations, id];
                        updateSettings({ connectedIntegrations: next });
                    }} className={`shrink-0 px-4 h-8 rounded-md text-sm font-medium border transition-colors ${connected
                        ? "border-line bg-surface-2 text-ink-2 hover:bg-surface-3"
                        : "border-line bg-surface-1 text-ink-1 hover:bg-surface-2"}`}>
														{connected ? "Disconnect" : "Connect"}
													</button>) : (<span className="shrink-0 px-4 h-8 rounded-full text-sm text-ink-3 bg-surface-2 flex items-center">
														Coming soon
													</span>)}
											</div>);
        })}
							</div>
						</TabsContent>
					</div>
				</Tabs>
			</DialogContent>
		</Dialog>);
}
