import { cn } from "#/lib/utils";
function Textarea({ className, ...props }) {
    return (<textarea data-slot="textarea" className={cn("flex field-sizing-content min-h-24 w-full rounded-md border border-line bg-transparent px-3 py-2 text-base shadow-xs transition-[color,box-shadow] outline-none placeholder:text-ink-3 focus-visible:border-accent disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-danger aria-invalid:ring-danger/20 md:text-sm", className)} {...props}/>);
}
export { Textarea };
