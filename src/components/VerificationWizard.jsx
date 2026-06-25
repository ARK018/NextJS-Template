import { useState } from "react";
import { Button } from "#/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, } from "#/components/ui/dialog";
import { Input } from "#/components/ui/input";
import { Label } from "#/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue, } from "#/components/ui/select";
import { getVerificationState, saveVerificationState } from "#/lib/auth";
const PROFESSIONAL_TITLES = [
    "Steuerberater/in",
    "Wirtschaftsprufer/in",
    "Rechtsanwalt/in (Tax)",
    "Fachanwalt/in fur Steuerrecht",
];
const SPECIALTIES = [
    "Income Tax",
    "Corporate Tax",
    "Cross-border Tax",
    "Sales Tax / VAT",
    "Real Estate Tax",
    "Succession & Estate",
];
const FEDERAL_STATES = [
    "Baden-Wurttemberg",
    "Bavaria",
    "Berlin",
    "Brandenburg",
    "Bremen",
    "Hamburg",
    "Hesse",
    "Lower Saxony",
    "Mecklenburg-Vorpommern",
    "North Rhine-Westphalia",
    "Rhineland-Palatinate",
    "Saarland",
    "Saxony",
    "Saxony-Anhalt",
    "Schleswig-Holstein",
    "Thuringia",
];
const PRACTICE_TYPES = [
    "Solo practitioner",
    "Small firm (2-5 advisors)",
    "Mid-size firm (6-20 advisors)",
    "Large firm (20+ advisors)",
];
const INQUIRY_VOLUMES = ["1-5", "6-15", "16-30", "30+"];
const REVENUE_LOST = [
    "Under 5,000 EUR",
    "5,000 - 15,000 EUR",
    "15,000 - 50,000 EUR",
    "Over 50,000 EUR",
    "Not sure",
];
const REFERRAL_SOURCES = [
    "Colleague recommendation",
    "Steuerberaterkammer",
    "Online search",
    "Conference / Event",
    "Social media",
    "Other",
];
export function VerificationWizard({ open, onOpenChange, onComplete, }) {
    const currentState = getVerificationState();
    const [step, setStep] = useState(currentState.step === 1 ? 2 : 1);
    // Step 1 fields
    const [registrationNumber, setRegistrationNumber] = useState(currentState.credentials?.registrationNumber ?? "");
    const [firmName, setFirmName] = useState(currentState.credentials?.firmName ?? "");
    const [professionalTitle, setProfessionalTitle] = useState(currentState.credentials?.professionalTitle ?? "");
    const [specialty, setSpecialty] = useState(currentState.credentials?.specialty ?? "");
    // Step 2 fields
    const [city, setCity] = useState(currentState.practice?.city ?? "");
    const [federalState, setFederalState] = useState(currentState.practice?.federalState ?? "");
    const [practiceType, setPracticeType] = useState(currentState.practice?.practiceType ?? "");
    const [inquiriesPerMonth, setInquiriesPerMonth] = useState(currentState.practice?.inquiriesPerMonth ?? "");
    const [revenueLost, setRevenueLost] = useState(currentState.practice?.revenueLost ?? "");
    const [referralSource, setReferralSource] = useState(currentState.practice?.referralSource ?? "");
    function handleStep1() {
        if (!registrationNumber || !firmName || !professionalTitle || !specialty)
            return;
        saveVerificationState({
            step: 1,
            credentials: {
                registrationNumber,
                firmName,
                professionalTitle,
                specialty,
            },
        });
        setStep(2);
    }
    function handleStep2() {
        if (!city || !federalState || !practiceType || !inquiriesPerMonth)
            return;
        saveVerificationState({
            step: 2,
            credentials: {
                registrationNumber,
                firmName,
                professionalTitle,
                specialty,
            },
            practice: {
                city,
                federalState,
                practiceType,
                inquiriesPerMonth,
                revenueLost: revenueLost || undefined,
                referralSource: referralSource || undefined,
            },
        });
        onComplete();
        onOpenChange(false);
    }
    return (<Dialog open={open} onOpenChange={onOpenChange}>
			<DialogContent className="sm:max-w-[540px] gap-0 p-0 bg-white rounded-2xl overflow-hidden">
				{/* Progress bar */}
				<div className="h-1 bg-ink-1/6">
					<div className="h-full bg-accent transition-all duration-300 ease-out" style={{ width: step === 1 ? "50%" : "100%" }}/>
				</div>

				<div className="px-10 pt-8 pb-10 min-h-[580px] flex flex-col">
					{step === 1 ? (<>
							<DialogHeader className="space-y-1.5 mb-8">
								<DialogTitle className="text-[22px] font-semibold tracking-tight">
									Verify your credentials
								</DialogTitle>
								<DialogDescription className="text-[14px] text-ink-3 text-pretty">
									This keeps the network advisor-only. Your data is never shared
									publicly.
								</DialogDescription>
							</DialogHeader>

							<div className="space-y-6 flex-1">
								{/* Registration number */}
								<div>
									<Label className="mb-2 text-[13px] font-medium text-ink-1">
										Steuerberaterkammer registration number{" "}
										<span className="text-danger">*</span>
									</Label>
									<Input placeholder="e.g. 12345/678" value={registrationNumber} onChange={(e) => setRegistrationNumber(e.target.value)} className="h-11 bg-white border-[#e0e0e0] text-[15px] focus-visible:border-accent focus-visible:ring-2 focus-visible:ring-accent/20"/>
									<p className="mt-1.5 text-[12px] text-ink-3">
										Found on your official registration certificate. We verify
										this against the Steuerberaterkammer registry.
									</p>
								</div>

								{/* Firm name */}
								<div>
									<Label className="mb-2 text-[13px] font-medium text-ink-1">
										Firm / Practice name <span className="text-danger">*</span>
									</Label>
									<Input placeholder="e.g. Kanzlei Muller Steuerberatung" value={firmName} onChange={(e) => setFirmName(e.target.value)} className="h-11 bg-white border-[#e0e0e0] text-[15px] focus-visible:border-accent focus-visible:ring-2 focus-visible:ring-accent/20"/>
								</div>

								{/* Professional title */}
								<div>
									<Label className="mb-2 text-[13px] font-medium text-ink-1">
										Professional title <span className="text-danger">*</span>
									</Label>
									<Select value={professionalTitle} onValueChange={setProfessionalTitle}>
										<SelectTrigger className="h-11! bg-white border-[#e0e0e0] text-[15px]">
											<SelectValue placeholder="Select your title"/>
										</SelectTrigger>
										<SelectContent>
											{PROFESSIONAL_TITLES.map((t) => (<SelectItem key={t} value={t}>
													{t}
												</SelectItem>))}
										</SelectContent>
									</Select>
								</div>

								{/* Specialty */}
								<div>
									<Label className="mb-2 text-[13px] font-medium text-ink-1">
										Primary specialty <span className="text-danger">*</span>
									</Label>
									<Select value={specialty} onValueChange={setSpecialty}>
										<SelectTrigger className="h-11! bg-white border-[#e0e0e0] text-[15px]">
											<SelectValue placeholder="Select your main area"/>
										</SelectTrigger>
										<SelectContent>
											{SPECIALTIES.map((s) => (<SelectItem key={s} value={s}>
													{s}
												</SelectItem>))}
										</SelectContent>
									</Select>
								</div>
							</div>

							{/* Actions */}
							<div className="flex gap-3 mt-auto pt-8">
								<Button variant="outline" onClick={() => onOpenChange(false)} className="h-11 px-6">
									Cancel
								</Button>
								<Button onClick={handleStep1} disabled={!registrationNumber ||
                !firmName ||
                !professionalTitle ||
                !specialty} className="h-11 px-6 flex-1">
									Continue
								</Button>
							</div>
						</>) : (<>
							<DialogHeader className="space-y-1.5 mb-8">
								<DialogTitle className="text-[22px] font-semibold tracking-tight">
									Tell us about your practice
								</DialogTitle>
								<DialogDescription className="text-[14px] text-ink-3">
									This helps us tailor risk alerts and match you with relevant
									network data.
								</DialogDescription>
							</DialogHeader>

							<div className="space-y-6 flex-1">
								{/* City + State row */}
								<div className="grid grid-cols-2 gap-4">
									<div>
										<Label className="mb-2 text-[13px] font-medium text-ink-1">
											City <span className="text-danger">*</span>
										</Label>
										<Input placeholder="e.g. Munich" value={city} onChange={(e) => setCity(e.target.value)} className="h-11 bg-white border-[#e0e0e0] text-[15px] focus-visible:border-accent focus-visible:ring-2 focus-visible:ring-accent/20"/>
									</div>
									<div>
										<Label className="mb-2 text-[13px] font-medium text-ink-1">
											Federal state <span className="text-danger">*</span>
										</Label>
										<Select value={federalState} onValueChange={setFederalState}>
											<SelectTrigger className="h-11! bg-white border-[#e0e0e0] text-[15px]">
												<SelectValue placeholder="Select state"/>
											</SelectTrigger>
											<SelectContent>
												{FEDERAL_STATES.map((s) => (<SelectItem key={s} value={s}>
														{s}
													</SelectItem>))}
											</SelectContent>
										</Select>
									</div>
								</div>

								{/* Practice type */}
								<div>
									<Label className="mb-2 text-[13px] font-medium text-ink-1">
										Practice type <span className="text-danger">*</span>
									</Label>
									<Select value={practiceType} onValueChange={setPracticeType}>
										<SelectTrigger className="h-11! bg-white border-[#e0e0e0] text-[15px]">
											<SelectValue placeholder="Select practice type"/>
										</SelectTrigger>
										<SelectContent>
											{PRACTICE_TYPES.map((t) => (<SelectItem key={t} value={t}>
													{t}
												</SelectItem>))}
										</SelectContent>
									</Select>
									<p className="mt-1.5 text-[12px] text-ink-3">
										Solo practitioners typically see the highest ROI from Tax
										Check
									</p>
								</div>

								{/* Inquiries per month */}
								<div>
									<Label className="mb-2 text-[13px] font-medium text-ink-1">
										New client inquiries per month{" "}
										<span className="text-danger">*</span>
									</Label>
									<Select value={inquiriesPerMonth} onValueChange={setInquiriesPerMonth}>
										<SelectTrigger className="h-11! bg-white border-[#e0e0e0] text-[15px]">
											<SelectValue placeholder="Approximate volume"/>
										</SelectTrigger>
										<SelectContent>
											{INQUIRY_VOLUMES.map((v) => (<SelectItem key={v} value={v}>
													{v}
												</SelectItem>))}
										</SelectContent>
									</Select>
									<p className="mt-1.5 text-[12px] text-ink-3">
										Higher inquiry volumes typically mean more exposure to
										problematic clients
									</p>
								</div>

								{/* Revenue lost (optional) */}
								<div>
									<Label className="mb-2 text-[13px] font-medium text-ink-1">
										Estimated annual revenue lost to non-paying clients
									</Label>
									<Select value={revenueLost} onValueChange={setRevenueLost}>
										<SelectTrigger className="h-11! bg-white border-[#e0e0e0] text-[15px]">
											<SelectValue placeholder="Select an estimate (optional)"/>
										</SelectTrigger>
										<SelectContent>
											{REVENUE_LOST.map((r) => (<SelectItem key={r} value={r}>
													{r}
												</SelectItem>))}
										</SelectContent>
									</Select>
								</div>

								{/* Referral source (optional) */}
								<div>
									<Label className="mb-2 text-[13px] font-medium text-ink-1">
										How did you hear about Tax Check?
									</Label>
									<Select value={referralSource} onValueChange={setReferralSource}>
										<SelectTrigger className="h-11! bg-white border-[#e0e0e0] text-[15px]">
											<SelectValue placeholder="Select one (optional)"/>
										</SelectTrigger>
										<SelectContent>
											{REFERRAL_SOURCES.map((r) => (<SelectItem key={r} value={r}>
													{r}
												</SelectItem>))}
										</SelectContent>
									</Select>
								</div>
							</div>

							{/* Actions */}
							<div className="flex gap-3 mt-auto pt-8">
								<Button variant="outline" onClick={() => setStep(1)} className="h-11 px-6">
									Back
								</Button>
								<Button onClick={handleStep2} disabled={!city ||
                !federalState ||
                !practiceType ||
                !inquiriesPerMonth} className="h-11 px-6 flex-1">
									Continue
								</Button>
							</div>
						</>)}
				</div>
			</DialogContent>
		</Dialog>);
}
