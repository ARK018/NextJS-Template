import { useState } from "react";
import { GradientCanvas } from "#/components/GradientCanvas";
import { IconEyeClosed, IconEyeOpen, IconLogo } from "#/components/Icons";
import { Button } from "#/components/ui/button";
import { Input } from "#/components/ui/input";
import { Label } from "#/components/ui/label";
import { Spinner } from "#/components/ui/spinner";
import { signup } from "#/lib/auth";

const TESTIMONIAL_AVATAR =
	"https://images.unsplash.com/photo-1651684215020-f7a5b6610f23?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MzZ8fHByb2ZpbGV8ZW58MHx8MHx8fDA%3D";

const INPUT_CLASS =
	"h-11 bg-white border-[#e0e0e0] text-[15px] focus-visible:border-accent focus-visible:ring-2 focus-visible:ring-accent/20";

export function SignUpPage({ onSuccess }) {
	const [firstName, setFirstName] = useState("");
	const [lastName, setLastName] = useState("");
	const [email, setEmail] = useState("");
	const [password, setPassword] = useState("");
	const [showPassword, setShowPassword] = useState(false);
	const [error, setError] = useState("");
	const [loading, setLoading] = useState(false);

	function handleSubmit(e) {
		e.preventDefault();
		setError("");
		setLoading(true);

		setTimeout(() => {
			const ok = signup(firstName, lastName, email, password);
			if (ok) {
				onSuccess();
			} else {
				setError("An account with this email already exists");
				setLoading(false);
			}
		}, 400);
	}

	return (
		<div className="min-h-screen grid grid-cols-1 lg:grid-cols-2">
			{/* Left — Form */}
			<div className="flex flex-col justify-center px-6 py-12 lg:px-16 xl:px-24 bg-white">
				<div className="w-full max-w-[480px] mx-auto">
					<div className="mb-8">
						<IconLogo className="h-7 w-auto text-ink-1 flex-shrink-0" />
					</div>

					<h1 className="text-[28px] font-semibold text-ink-1 tracking-tight">
						Create your account
					</h1>
					<p className="mt-2 text-[15px] text-ink-3">
						Takes less than 3 minutes. No payment required.
					</p>

					<form onSubmit={handleSubmit} className="mt-8">
						{/* Name row */}
						<div className="grid grid-cols-2 gap-4 mb-5">
							<div>
								<Label
									htmlFor="signup-first"
									className="mb-2 text-[13px] font-medium text-ink-1"
								>
									First name <span className="text-danger">*</span>
								</Label>
								<Input
									id="signup-first"
									type="text"
									placeholder="Thomas"
									value={firstName}
									onChange={(e) => setFirstName(e.target.value)}
									autoFocus
									className={INPUT_CLASS}
									required
								/>
							</div>
							<div>
								<Label
									htmlFor="signup-last"
									className="mb-2 text-[13px] font-medium text-ink-1"
								>
									Last name <span className="text-danger">*</span>
								</Label>
								<Input
									id="signup-last"
									type="text"
									placeholder="Muller"
									value={lastName}
									onChange={(e) => setLastName(e.target.value)}
									className={INPUT_CLASS}
									required
								/>
							</div>
						</div>

						{/* Email */}
						<div className="mb-5">
							<Label
								htmlFor="signup-email"
								className="mb-2 text-[13px] font-medium text-ink-1"
							>
								Work email <span className="text-danger">*</span>
							</Label>
							<Input
								id="signup-email"
								type="email"
								placeholder="you@kanzlei.de"
								value={email}
								onChange={(e) => setEmail(e.target.value)}
								autoComplete="email"
								className={INPUT_CLASS}
								required
							/>
							<p className="mt-1.5 text-[12px] text-ink-3">
								We'll send a verification link to this address
							</p>
						</div>

						{/* Password */}
						<div className="mb-8">
							<Label
								htmlFor="signup-password"
								className="mb-2 text-[13px] font-medium text-ink-1"
							>
								Password <span className="text-danger">*</span>
							</Label>
							<div className="relative">
								<Input
									id="signup-password"
									type={showPassword ? "text" : "password"}
									placeholder="Min. 8 characters"
									value={password}
									onChange={(e) => setPassword(e.target.value)}
									autoComplete="new-password"
									minLength={8}
									className={`${INPUT_CLASS} pr-16`}
									required
								/>
								<button
									type="button"
									onClick={() => setShowPassword((v) => !v)}
									className="absolute right-3 top-1/2 -translate-y-1/2 text-ink-3 hover:text-ink-2 transition-colors focus:outline-none"
									aria-label={showPassword ? "Hide password" : "Show password"}
								>
									{showPassword ? (
										<IconEyeClosed className="w-5 h-5" />
									) : (
										<IconEyeOpen className="w-5 h-5" />
									)}
								</button>
							</div>
						</div>

						{error && (
							<p className="text-sm text-danger font-medium mb-4">{error}</p>
						)}

						<Button
							type="submit"
							disabled={loading}
							className="w-full h-12 text-[15px] font-semibold rounded-lg"
						>
							{loading ? <Spinner className="size-5" /> : "Continue"}
						</Button>
					</form>

					<p className="mt-6 text-[13px] text-ink-3 text-center">
						Already have an account?{" "}
						<a
							href="/signin"
							className="text-accent font-medium hover:text-accent/80 transition-colors"
						>
							Sign in
						</a>
					</p>
				</div>
			</div>

			{/* Right — Testimonial */}
			<div className="hidden lg:flex flex-col items-center justify-center px-12 xl:px-20 relative overflow-hidden">
				<GradientCanvas />
				{/* Testimonial card */}
				<div className="relative z-10 w-full max-w-[440px]">
					<div className="bg-white rounded-2xl border border-ink-1/6 p-8 shadow-[0_1px_3px_rgba(0,0,0,0.04)]">
						<p className="text-[17px] leading-relaxed text-ink-1 italic">
							"Within the first week I identified two serial non-payers that
							would have cost me &euro;4,800 in wasted hours. This pays for
							itself."
						</p>
						<div className="flex items-center gap-3.5 mt-6">
							<div className="size-11 rounded-full bg-accent/10 flex items-center justify-center overflow-hidden ring-2 ring-ink-1/6">
								<img
									src={TESTIMONIAL_AVATAR}
									alt="Lisa Krause"
									className="w-full h-full object-cover"
								/>
							</div>
							<div>
								<p className="text-[14px] font-semibold text-ink-1">
									Lisa Krause
								</p>
								<p className="text-[13px] text-ink-3">
									Solo practitioner, Berlin
								</p>
							</div>
						</div>
					</div>

					{/* Stats */}
					<div className="mt-10 text-center">
						<p className="text-[15px] text-ink-2">
							<span className="text-accent font-semibold">400+</span> tax
							advisors trust Tax Check to protect their practice
						</p>
					</div>
				</div>
			</div>
		</div>
	);
}
