"use client";
import { Tabs as TabsPrimitive } from "radix-ui";
import { cn } from "#/lib/utils";
function Tabs({ className, ...props }) {
    return (<TabsPrimitive.Root data-slot="tabs" className={cn("flex flex-col", className)} {...props}/>);
}
function TabsList({ className, ...props }) {
    return (<TabsPrimitive.List data-slot="tabs-list" className={cn("flex items-center gap-8", className)} {...props}/>);
}
function TabsTrigger({ className, ...props }) {
    return (<TabsPrimitive.Trigger data-slot="tabs-trigger" className={cn("relative outline-none cursor-pointer py-5 text-base text-ink-1/60 transition-colors", "data-[state=active]:text-accent", "disabled:pointer-events-none disabled:opacity-50", "[&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4", className)} {...props}/>);
}
function TabsContent({ className, ...props }) {
    return (<TabsPrimitive.Content data-slot="tabs-content" className={cn("flex-1 outline-none", className)} {...props}/>);
}
export { Tabs, TabsList, TabsTrigger, TabsContent };
