import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";
export function cn(...inputs) {
    return twMerge(clsx(inputs));
}
export function formatEur(amount) {
    return `€${new Intl.NumberFormat("en-US", { maximumFractionDigits: 0 }).format(amount)}`;
}
