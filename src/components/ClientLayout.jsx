"use client";

import { useEffect, useState, Suspense } from "react";
import { usePathname, useRouter } from "next/navigation";
import { isAuthenticated } from "#/lib/auth";
import { migrateAdvisorFields, seedIfNeeded } from "#/data/cases";
import { Sidebar } from "#/components/Sidebar";
import { Header } from "#/components/Header";
import { Toaster } from "#/components/ui/toaster";
import TanStackQueryProvider from "#/integrations/tanstack-query/root-provider";

function AuthGuard({ children }) {
  const [authed, setAuthed] = useState(null);
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    const authenticated = isAuthenticated();
    setAuthed(authenticated);
    migrateAdvisorFields();
    seedIfNeeded();

    const isAuthPage = pathname === "/signin" || pathname === "/signup";
    if (!authenticated && !isAuthPage) {
      router.replace("/signin");
    }
  }, [pathname, router]);

  // Prevent flash/render before auth check is run
  if (authed === null) {
    return (
      <div className="min-h-screen bg-surface-1 flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-accent"></div>
      </div>
    );
  }

  const isAuthPage = pathname === "/signin" || pathname === "/signup";

  if (isAuthPage) {
    return <>{children}</>;
  }

  if (!authed) {
    return null;
  }

  return (
    <div className="grid grid-cols-[280px_1fr] min-h-screen bg-surface-1" vaul-drawer-wrapper="">
      <Sidebar />
      <main className="min-w-0 flex flex-col">
        <Header />
        {children}
      </main>
    </div>
  );
}

export function ClientLayout({ children }) {
  return (
    <TanStackQueryProvider>
      <Suspense fallback={
        <div className="min-h-screen bg-surface-1 flex items-center justify-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-accent"></div>
        </div>
      }>
        <AuthGuard>{children}</AuthGuard>
        <Toaster />
      </Suspense>
    </TanStackQueryProvider>
  );
}
