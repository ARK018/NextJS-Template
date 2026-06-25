import { cn } from "#/lib/utils";
function Skeleton({ className, ...props }) {
    return (<div data-slot="skeleton" className={cn("animate-pulse rounded-md bg-ink-1/8", className)} {...props}/>);
}
export { Skeleton };
