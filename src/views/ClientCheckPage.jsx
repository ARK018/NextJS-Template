"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { useClientCheck } from "#/hooks/useClientCheck";
import { useRecentSearches } from "#/hooks/useRecentSearches";
import { ClientResultDrawer } from "#/components/client-check/ClientResultDrawer";
import { ClientSearchBar } from "#/components/client-check/ClientSearchBar";
import { RecentSearches } from "#/components/client-check/RecentSearches";

export function ClientCheckPage() {
    const searchParams = useSearchParams();
    const initialEmail = searchParams.get("email") || "";
    const router = useRouter();
    const [searchedEmail, setSearchedEmail] = useState(initialEmail);
    const [inputValue, setInputValue] = useState(initialEmail);
    const [open, setOpen] = useState(!!initialEmail);
    const closeTimer = useRef(undefined);
    const { recents, addRecent, removeRecent } = useRecentSearches();
    const { data: result, isLoading } = useClientCheck(searchedEmail);
    // biome-ignore lint/correctness/useExhaustiveDependencies: runs once on mount with initial URL param
    useEffect(() => {
        if (initialEmail)
            addRecent(initialEmail);
        return () => clearTimeout(closeTimer.current);
    }, []);
    function handleSearch(email) {
        addRecent(email);
        setSearchedEmail(email);
        setInputValue(email);
        setOpen(true);
    }
    function handleOpenChange(isOpen) {
        setOpen(isOpen);
        if (!isOpen) {
            if (initialEmail) {
                // came from header search — go back to previous page after animation
                closeTimer.current = setTimeout(() => router.back(), 300);
            }
            else {
                // on the page directly — just reset state
                closeTimer.current = setTimeout(() => {
                    setSearchedEmail("");
                    setInputValue("");
                }, 300);
            }
        }
    }
    return (<ClientResultDrawer open={open} onOpenChange={handleOpenChange} result={result ?? undefined} isLoading={isLoading} searchedEmail={searchedEmail}>
			<div className="flex items-center justify-center min-h-screen">
				<div className="flex flex-col gap-12 w-full max-w-2xl px-8">
					<div className="flex flex-col gap-1">
						<h1 className="text-2xl font-bold text-ink-1">Search a client</h1>
						<p className="text-base text-ink-1/60">
							See what the advisor network knows before you invest time.
						</p>
					</div>
					<ClientSearchBar value={inputValue} onChange={setInputValue} onSearch={handleSearch}/>
					<RecentSearches recents={recents} onSelect={handleSearch} onRemove={removeRecent}/>
				</div>
			</div>
		</ClientResultDrawer>);
}
