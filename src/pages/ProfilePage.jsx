import { useState } from "react";
import { Button } from "#/components/ui/button";
import { Input } from "#/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue, } from "#/components/ui/select";
import { Switch } from "#/components/ui/switch";

function SectionHeader({ title, description, }) {
    return (<div className="mb-4">
			<h2 className="text-lg font-semibold text-ink-1">{title}</h2>
			{description && (<p className="text-sm text-ink-3 mt-0.5">{description}</p>)}
		</div>);
}

function FieldLabel({ children }) {
    return <span className="block text-sm text-ink-2 mb-1.5">{children}</span>;
}

function PersonalDetails() {
    const [name, setName] = useState("Dr. Thomas Müller");
    const [email, setEmail] = useState("t.mueller@taxberatung.de");
    const [specialty, setSpecialty] = useState("cross-border-tax");
    const [region, setRegion] = useState("Munich, Germany");
    return (<section>
			<SectionHeader title="Personal Details" description="Update your name, contact, and practice information."/>
			<div className="grid grid-cols-2 gap-x-6 gap-y-5">
				<div>
					<FieldLabel>Full name</FieldLabel>
					<Input value={name} onChange={(e) => setName(e.target.value)} className="border-line rounded-lg h-9 px-3 text-sm text-ink-1"/>
				</div>
				<div>
					<FieldLabel>Email</FieldLabel>
					<Input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="border-line rounded-lg h-9 px-3 text-sm text-ink-1"/>
				</div>
				<div>
					<FieldLabel>Specialty</FieldLabel>
					<Select value={specialty} onValueChange={setSpecialty}>
						<SelectTrigger className="border-line rounded-lg h-9 px-3 text-sm text-ink-1 w-full">
							<SelectValue />
						</SelectTrigger>
						<SelectContent>
							<SelectItem value="cross-border-tax">Cross-border Tax</SelectItem>
							<SelectItem value="corporate-tax">Corporate Tax</SelectItem>
							<SelectItem value="vat">VAT & Indirect Tax</SelectItem>
							<SelectItem value="personal-tax">Personal Tax</SelectItem>
							<SelectItem value="transfer-pricing">Transfer Pricing</SelectItem>
						</SelectContent>
					</Select>
				</div>
				<div>
					<FieldLabel>Region</FieldLabel>
					<Input value={region} onChange={(e) => setRegion(e.target.value)} className="border-line rounded-lg h-9 px-3 text-sm text-ink-1"/>
				</div>
			</div>
			<div className="mt-6 flex justify-end">
				<Button size="sm">Save changes</Button>
			</div>
		</section>);
}

function SecurityRow({ title, description, action, }) {
    return (<div className="flex items-center justify-between py-5 border-t border-line">
			<div>
				<p className="text-sm font-semibold text-ink-1">{title}</p>
				<p className="text-sm text-ink-3 mt-0.5">{description}</p>
			</div>
			<div className="shrink-0 ml-8">{action}</div>
		</div>);
}

function Security() {
    const [twoFactor, setTwoFactor] = useState(false);
    return (<section>
			<SectionHeader title="Security" description="Manage your account security."/>
			<div className="border-b border-line">
				<SecurityRow title="Two-factor authentication" description="Add an extra layer of security to your account" action={<Switch checked={twoFactor} onCheckedChange={setTwoFactor} className="data-[state=unchecked]:bg-ink-1/15 data-[state=checked]:bg-accent *:data-[slot=switch-thumb]:bg-white"/>}/>
				<SecurityRow title="Change password" description="Last changed 3 months ago" action={<Button variant="outline" size="sm">
							Update
						</Button>}/>
			</div>
		</section>);
}

function Subscription() {
    return (<section>
			<SectionHeader title="Subscription" description="Your current plan and billing details."/>
			<div className="bg-surface-3 rounded-xl px-6 pt-6 pb-0 overflow-hidden">
				<div className="flex items-start justify-between mb-4">
					<div>
						<p className="text-xs font-semibold text-ink-3 uppercase tracking-wide mb-1">
							Current Plan
						</p>
						<p className="text-lg font-bold text-ink-1">Professional</p>
					</div>
					<span className="text-xs font-semibold text-white bg-green-500 rounded-full px-3 py-1">
						Active
					</span>
				</div>

				<div className="mb-5">
					<span className="text-3xl font-bold text-ink-1">€149</span>
					<span className="text-sm text-ink-3 ml-1">/month</span>
				</div>

				<ul className="flex flex-col gap-2 mb-5">
					{[
            "Unlimited client checks — run as many risk assessments as you need",
            "Full network access — view and contribute to the advisor community",
            "Priority alerts & weekly digest — stay informed on your watchlist",
            "Advanced pattern detection — identify serial non-payers and late-payers",
            "Export reports — download PDF summaries for client files",
        ].map((feature) => (<li key={feature} className="flex items-start gap-2 text-sm text-ink-2">
							<svg className="size-4 text-green-500 shrink-0 mt-0.5" viewBox="0 0 16 16" fill="none">
								<path d="M3 8l3.5 3.5L13 4.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
							</svg>
							{feature}
						</li>))}
				</ul>

				<div className="border-t border-line/50 -mx-6 px-6 py-4 flex items-center justify-between">
					<p className="text-sm text-ink-3">Next billing: April 1, 2024</p>
					<div className="flex items-center gap-2">
						<span className="text-white text-xs font-bold px-2 py-1 rounded" style={{ backgroundColor: "#1a1f71" }}>
							VISA
						</span>
						<span className="text-sm text-ink-3">···· 4242</span>
					</div>
				</div>
			</div>
		</section>);
}

function DataPrivacy() {
    return (<section>
			<SectionHeader title="Data & Privacy" description="Download or delete your data from the platform."/>
			<div className="flex gap-3">
				<Button variant="outline">Export my data</Button>
				<Button variant="outline" className="text-danger border-danger/30 hover:bg-danger/5 hover:text-danger">
					Delete my account
				</Button>
			</div>
		</section>);
}

export function ProfilePage() {
    return (<section className="px-10 py-10 ">
			<div className="max-w-[840px] mx-auto">
				<div>
					<h1 className="text-2xl font-bold text-ink-1">Profile</h1>
					<p className="text-sm text-ink-3 mt-1">
						Manage your personal information and account preferences.
					</p>
				</div>

				<div className="flex flex-col gap-16 mt-8">
					<PersonalDetails />
					<Security />
					<Subscription />
					<DataPrivacy />
				</div>
			</div>
		</section>);
}
