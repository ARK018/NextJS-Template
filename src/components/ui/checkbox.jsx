import { Checkbox as CheckboxPrimitive } from "radix-ui";
import { cn } from "#/lib/utils";
function Checkbox({ className, ...props }) {
    return (<CheckboxPrimitive.Root data-slot="checkbox" className={cn("size-4 shrink-0 rounded border border-ink-1/20 bg-transparent outline-none transition-colors", "focus-visible:border-accent focus-visible:ring-[3px] focus-visible:ring-accent/50", "disabled:cursor-not-allowed disabled:opacity-50", "data-[state=checked]:bg-accent data-[state=checked]:border-accent", className)} {...props}>
			<CheckboxPrimitive.Indicator className="flex items-center justify-center text-white">
				<svg className="size-2.5" viewBox="0 0 10 8" fill="none">
					<path d="M1 4l3 3 5-6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
				</svg>
			</CheckboxPrimitive.Indicator>
		</CheckboxPrimitive.Root>);
}
export { Checkbox };
