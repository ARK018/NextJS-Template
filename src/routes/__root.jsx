import { TanStackDevtools } from "@tanstack/react-devtools";
import { createRootRouteWithContext, HeadContent, Scripts, } from "@tanstack/react-router";
import { TanStackRouterDevtoolsPanel } from "@tanstack/react-router-devtools";
import { useEffect, useState } from "react";
import { Header } from "../components/Header";
import { Sidebar } from "../components/Sidebar";
import { Toaster } from "../components/ui/toaster";
import { migrateAdvisorFields, seedIfNeeded } from "../data/cases";
import TanStackQueryDevtools from "../integrations/tanstack-query/devtools";
import TanStackQueryProvider from "../integrations/tanstack-query/root-provider";
import { isAuthenticated } from "../lib/auth";
import appCss from "../styles.css?url";
export const Route = createRootRouteWithContext()({
    head: () => ({
        meta: [
            {
                charSet: "utf-8",
            },
            {
                name: "viewport",
                content: "width=device-width, initial-scale=1",
            },
            {
                title: "Cyra Labs",
            },
        ],
        links: [
            {
                rel: "icon",
                type: "image/svg+xml",
                href: "/favicon.svg",
            },
            {
                rel: "stylesheet",
                href: appCss,
            },
        ],
    }),
    shellComponent: RootDocument,
});
function RootDocument({ children }) {
    const [authed, setAuthed] = useState(null);
    useEffect(() => {
        const authenticated = isAuthenticated();
        setAuthed(authenticated);
        migrateAdvisorFields();
        seedIfNeeded();
        if (!authenticated && window.location.pathname !== "/signin" && window.location.pathname !== "/signup") {
            window.location.href = "/signin";
        }
    }, []);
    const isAuthPage = typeof window !== "undefined" && (window.location.pathname === "/signin" || window.location.pathname === "/signup");
    return (<html lang="en" suppressHydrationWarning>
			<head>
				<HeadContent />
			</head>
			<body className="bg-surface-1 text-ink-1 font-sans antialiased overflow-x-hidden wrap-anywhere">
				{authed === null ? null : isAuthPage ? (children) : authed ? (<TanStackQueryProvider>
						<div className="grid grid-cols-[280px_1fr] min-h-screen bg-surface-1" vaul-drawer-wrapper="">
							<Sidebar />
							<main className="min-w-0 flex flex-col">
								<Header />
								{children}
							</main>
						</div>
						<Toaster />
						<TanStackDevtools config={{
                position: "bottom-right",
            }} plugins={[
                {
                    name: "Tanstack Router",
                    render: <TanStackRouterDevtoolsPanel />,
                },
                TanStackQueryDevtools,
            ]}/>
					</TanStackQueryProvider>) : null}
				<Scripts />
			</body>
		</html>);
}
