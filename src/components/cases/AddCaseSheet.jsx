import { useState } from "react";
import { Button } from "#/components/ui/button";
import { Input } from "#/components/ui/input";
import { Label } from "#/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue, } from "#/components/ui/select";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, } from "#/components/ui/sheet";
import { Spinner } from "#/components/ui/spinner";
import { Textarea } from "#/components/ui/textarea";
import { useAddCase } from "#/hooks/useAddCase";
const SERVICE_TYPES = [
    "Income Tax",
    "Sales Tax",
    "Property Tax",
    "Value Added Tax",
    "Corporate Tax",
    "Luxury Tax",
    "Excise Tax",
    "Import Tax",
];
const PATTERNS = [
    {
        value: "serial-non-payer",
        label: "Serial Non Payer",
        description: "Client has a history of not paying invoices",
    },
    {
        value: "ghosts-after-delivery",
        label: "Ghosts after delivery",
        description: "Disappears after receiving work product",
    },
    {
        value: "price-negotiator",
        label: "Price negotiator",
        description: "Renegotiates fees after agreeing to terms",
    },
    {
        value: "scope-creep",
        label: "Scope creep",
        description: "Continuously expands scope without adjusting payment",
    },
    {
        value: "late-payer",
        label: "Late payer",
        description: "Consistently pays after the due date",
    },
    {
        value: "regular-payer",
        label: "Regular Payer",
        description: "Pays on time and respects agreements",
    },
];
const EMPTY = {
    clientName: "",
    email: "",
    region: "",
    serviceType: "Income Tax",
    pattern: "serial-non-payer",
    unpaidAmount: 0,
    hoursInvested: 0,
    notes: "",
};
export function AddCaseSheet({ open, onOpenChange }) {
    const [form, setForm] = useState(EMPTY);
    const mutation = useAddCase();
    function handleSubmit(e) {
        e.preventDefault();
        mutation.mutate(form, {
            onSuccess: () => {
                setForm(EMPTY);
                onOpenChange(false);
            },
        });
    }
    return (<Sheet open={open} onOpenChange={onOpenChange}>
			<SheetContent className="max-w-[1080px] overflow-y-auto bg-surface-1 px-12 py-12 gap-0" side="right">
				<SheetHeader className="p-0 mb-12">
					<SheetTitle className="text-2xl">Add Case</SheetTitle>
					<SheetDescription className="text-base text-ink-2">
						Report a client to help protect the advisor network.
					</SheetDescription>
				</SheetHeader>

				<form onSubmit={handleSubmit} className="space-y-12">
					{/* Section 1: Client Information */}
					<div className="grid grid-cols-12 gap-8">
						<div className="col-span-4">
							<p className="font-medium text-ink-1">Client Information</p>
							<p className="text-sm text-ink-3 mt-1">
								Enter the client's details. Email is used as the unique
								identifier.
							</p>
						</div>
						<div className="col-span-8 grid grid-cols-2 gap-8">
							<div className="space-y-1.5">
								<Label htmlFor="clientName">Full Name</Label>
								<Input id="clientName" value={form.clientName} onChange={(e) => setForm((f) => ({ ...f, clientName: e.target.value }))} required/>
							</div>
							<div className="space-y-1.5">
								<Label htmlFor="email">Email</Label>
								<Input id="email" type="email" value={form.email} onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))} required/>
							</div>
							<div className="space-y-1.5">
								<Label htmlFor="region">Region</Label>
								<Input id="region" placeholder="Munich, Germany" value={form.region} onChange={(e) => setForm((f) => ({ ...f, region: e.target.value }))} required/>
							</div>
							<div className="space-y-1.5">
								<Label>Service Type</Label>
								<Select value={form.serviceType} onValueChange={(v) => setForm((f) => ({ ...f, serviceType: v }))}>
									<SelectTrigger>
										<SelectValue />
									</SelectTrigger>
									<SelectContent>
										{SERVICE_TYPES.map((t) => (<SelectItem key={t} value={t}>
												{t}
											</SelectItem>))}
									</SelectContent>
								</Select>
							</div>
						</div>
					</div>

					<div className="border-t border-line"/>

					{/* Section 2: Behaviour Pattern */}
					<div className="grid grid-cols-12 gap-8">
						<div className="col-span-4">
							<p className="font-medium text-ink-1">Behaviour Pattern</p>
							<p className="text-sm text-ink-3 mt-1">
								Select the pattern that best describes the client's behaviour.
							</p>
						</div>
						<div className="col-span-8 space-y-3">
							{PATTERNS.map(({ value, label, description }) => (<label key={value} className={`flex items-center justify-between p-4 rounded-lg border cursor-pointer transition-colors ${form.pattern === value
                ? "border-accent bg-accent/5"
                : "border-line hover:bg-surface-2"}`}>
									<div>
										<p className="font-medium text-ink-1">{label}</p>
										<p className="text-sm text-ink-3">{description}</p>
									</div>
									<input type="radio" name="pattern" value={value} checked={form.pattern === value} onChange={() => setForm((f) => ({ ...f, pattern: value }))} className="accent-accent size-4"/>
								</label>))}
						</div>
					</div>

					<div className="border-t border-line"/>

					{/* Section 3: Case Details */}
					<div className="grid grid-cols-12 gap-8">
						<div className="col-span-4">
							<p className="font-medium text-ink-1">Case Details</p>
							<p className="text-sm text-ink-3 mt-1">
								Add the financial details and any notes for other advisors.
							</p>
						</div>
						<div className="col-span-8 space-y-8">
							<div className="grid grid-cols-2 gap-8">
								<div className="space-y-1.5">
									<Label htmlFor="unpaid">Unpaid amount (€)</Label>
									<Input id="unpaid" type="number" min={0} value={form.unpaidAmount || ""} onChange={(e) => setForm((f) => ({
            ...f,
            unpaidAmount: Number(e.target.value),
        }))} required/>
								</div>
								<div className="space-y-1.5">
									<Label htmlFor="hours">Hours invested</Label>
									<Input id="hours" type="number" min={0} value={form.hoursInvested || ""} onChange={(e) => setForm((f) => ({
            ...f,
            hoursInvested: Number(e.target.value),
        }))} required/>
								</div>
							</div>
							<div className="space-y-1.5">
								<Label htmlFor="notes">Notes for the network</Label>
								<Textarea id="notes" placeholder="Describe the situation and any financial impact." rows={8} value={form.notes} onChange={(e) => setForm((f) => ({ ...f, notes: e.target.value }))}/>
							</div>
						</div>
					</div>

					{/* Actions */}
					<div className="flex justify-end gap-3 pt-4 border-t border-line">
						<Button type="button" variant="secondary" className="min-w-36" onClick={() => onOpenChange(false)}>
							Back
						</Button>
						<Button type="submit" disabled={mutation.isPending} className="min-w-36">
							{mutation.isPending ? <Spinner /> : "Submit Case"}
						</Button>
					</div>
				</form>
			</SheetContent>
		</Sheet>);
}
