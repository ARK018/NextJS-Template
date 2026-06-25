import { Toast as ToastPrimitive } from "radix-ui";
import { cn } from "#/lib/utils";
const ToastProvider = ToastPrimitive.Provider;
function ToastViewport({ className, ...props }) {
    return (<ToastPrimitive.Viewport className={cn("fixed bottom-0 right-0 z-[100] flex max-h-screen w-full flex-col-reverse gap-2 p-4 sm:max-w-[380px]", className)} {...props}/>);
}
function Toast({ className, ...props }) {
    return (<ToastPrimitive.Root className={cn("group pointer-events-auto relative flex w-full items-center justify-between gap-3 overflow-hidden rounded-xl border border-ink-1/10 bg-surface-2 px-4 py-3 shadow-lg transition-all", "data-[state=open]:animate-in data-[state=closed]:animate-out", "data-[state=closed]:fade-out-80 data-[state=closed]:slide-out-to-right-full", "data-[state=open]:slide-in-from-bottom-full", className)} {...props}/>);
}
function ToastTitle({ className, ...props }) {
    return (<ToastPrimitive.Title className={cn("text-sm font-semibold text-ink-1", className)} {...props}/>);
}
function ToastDescription({ className, ...props }) {
    return (<ToastPrimitive.Description className={cn("text-sm text-ink-3", className)} {...props}/>);
}
function ToastClose({ className, ...props }) {
    return (<ToastPrimitive.Close className={cn("ml-auto shrink-0 rounded-md p-1 text-ink-3 hover:text-ink-1 transition-colors", className)} toast-close="" {...props}>
			<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
				<path d="M18 6 6 18M6 6l12 12"/>
			</svg>
		</ToastPrimitive.Close>);
}
export { ToastProvider, ToastViewport, Toast, ToastTitle, ToastDescription, ToastClose, };
