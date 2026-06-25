import { LoaderIcon } from "lucide-react";
import { cn } from "#/lib/utils";
function Spinner({ className }) {
    return (<LoaderIcon role="status" aria-label="Loading" className={cn("size-4 animate-spin", className)}/>);
}
export { Spinner };
