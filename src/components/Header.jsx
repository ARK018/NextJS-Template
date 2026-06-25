"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { LogOut, User } from "lucide-react";
import { useCallback, useEffect, useId, useRef, useState, useSyncExternalStore, } from "react";
import { useCases } from "#/hooks/useCases";
import { useRecentSearches } from "#/hooks/useRecentSearches";
import { isVerified, logout } from "#/lib/auth";
import { AddCaseSheet } from "./cases/AddCaseSheet";
import { IconAddCase, IconClose } from "./Icons";
import { KbdShortcut } from "./ui/kbd";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger, } from "./ui/dropdown-menu";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger, } from "./ui/tooltip";
const subscribe = (cb) => {
    window.addEventListener("verification-changed", cb);
    return () => window.removeEventListener("verification-changed", cb);
};
function useIsVerified() {
    return useSyncExternalStore(subscribe, isVerified);
}
export function Header() {
    const [addCaseOpen, setAddCaseOpen] = useState(false);
    const [searchValue, setSearchValue] = useState("");
    const [dropdownOpen, setDropdownOpen] = useState(false);
    const [activeIndex, setActiveIndex] = useState(-1);
    const router = useRouter();
    const { recents } = useRecentSearches();
    const { data: cases } = useCases();
    const listboxId = useId();
    const verified = useIsVerified();
    const searchInputRef = useRef(null);
    const blurTimer = useRef(undefined);
    useEffect(() => {
        function handleKeyDown(e) {
            if ((e.metaKey || e.ctrlKey) && e.key === "k") {
                e.preventDefault();
                searchInputRef.current?.focus();
            }
        }
        document.addEventListener("keydown", handleKeyDown);
        return () => document.removeEventListener("keydown", handleKeyDown);
    }, []);
    const query = searchValue.toLowerCase().trim();
    const caseEmails = cases?.map((c) => c.email) ?? [];
    const suggestions = query
        ? // When typing: match recents first, then case emails not already in recents
            [
                ...recents.filter((r) => r.toLowerCase().includes(query)),
                ...caseEmails.filter((e) => e.toLowerCase().includes(query) && !recents.includes(e)),
            ]
        : recents;
    const visibleSuggestions = suggestions.slice(0, 5);
    const showDropdown = dropdownOpen && visibleSuggestions.length > 0;
    function commitSearch(email) {
        if (!email.trim())
            return;
        setDropdownOpen(false);
        setActiveIndex(-1);
        setSearchValue(email);
        router.push(`/client-check?email=${encodeURIComponent(email.trim())}`);
    }
    function handleSearch(e) {
        e.preventDefault();
        if (activeIndex >= 0 && visibleSuggestions[activeIndex]) {
            commitSearch(visibleSuggestions[activeIndex]);
        }
        else {
            commitSearch(searchValue);
        }
    }
    function handleFocus() {
        clearTimeout(blurTimer.current);
        setDropdownOpen(true);
        setActiveIndex(-1);
    }
    const handleBlur = useCallback(() => {
        blurTimer.current = setTimeout(() => {
            setDropdownOpen(false);
            setActiveIndex(-1);
        }, 150);
    }, []);
    function handleKeyDown(e) {
        if (!showDropdown)
            return;
        if (e.key === "ArrowDown") {
            e.preventDefault();
            setActiveIndex((i) => Math.min(i + 1, visibleSuggestions.length - 1));
        }
        else if (e.key === "ArrowUp") {
            e.preventDefault();
            setActiveIndex((i) => Math.max(i - 1, -1));
        }
        else if (e.key === "Escape") {
            setDropdownOpen(false);
            setActiveIndex(-1);
        }
    }
    return (<>
			<header className="sticky top-0 z-40 flex items-center gap-4 px-8 py-3 bg-surface-1/90 backdrop-blur-sm">
				{/* Search bar */}
				<form onSubmit={handleSearch} className={`relative transition-[width] duration-200 ease-out ${dropdownOpen ? "w-[440px]" : "w-[400px]"}`}>
					<svg className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-ink-3 pointer-events-none" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75}>
						<circle cx="11" cy="11" r="7.5"/>
						<path d="M17 17l3.5 3.5" strokeLinecap="round"/>
					</svg>
					<input ref={searchInputRef} type="search" placeholder="Search client by email" value={searchValue} onChange={(e) => {
            setSearchValue(e.target.value);
            setActiveIndex(-1);
        }} onFocus={handleFocus} onBlur={handleBlur} onKeyDown={handleKeyDown} role="combobox" aria-expanded={showDropdown} aria-autocomplete="list" aria-controls={listboxId} aria-activedescendant={activeIndex >= 0
            ? `${listboxId}-option-${activeIndex}`
            : undefined} className="w-full pl-9 pr-14 py-2.5 text-sm bg-ink-1/4 border-none rounded-lg text-ink-1 placeholder:text-ink-3 focus:outline-none transition-all [&::-webkit-search-cancel-button]:hidden"/>
					{!searchValue && (<KbdShortcut shortcut="mod+k" className="absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none"/>)}
					{searchValue && (<button type="button" onClick={() => {
                setSearchValue("");
                setDropdownOpen(true);
            }} className="absolute right-2.5 top-1/2 -translate-y-1/2 p-0.5 rounded text-ink-3 hover:text-ink-1 transition-colors" aria-label="Clear search">
							<IconClose className="size-5"/>
						</button>)}

					{/* Dropdown */}
					{showDropdown && (<ul id={listboxId} role="listbox" aria-label="Recent searches" className="absolute top-full left-0 right-0 mt-1.5 bg-white border border-ink-1/10 rounded-xl shadow-lg overflow-hidden z-50">
							{!searchValue.trim() && (<li className="px-3 pt-2.5 pb-1 text-[11px] font-medium tracking-wider text-ink-3 uppercase select-none">
									Recent searches
								</li>)}
							{visibleSuggestions.map((email, i) => {
                const isRecent = recents.includes(email);
                return (<li key={email} id={`${listboxId}-option-${i}`} role="option" tabIndex={-1} aria-selected={i === activeIndex} onMouseDown={(e) => {
                        e.preventDefault();
                        commitSearch(email);
                    }} onMouseEnter={() => setActiveIndex(i)} className={`flex items-center gap-3 px-3 py-2.5 cursor-pointer text-sm transition-colors ${i === activeIndex
                        ? "bg-ink-1/8 text-ink-1"
                        : "text-ink-2 hover:bg-ink-1/4"}`}>
										{isRecent ? (
                    /* Clock icon for recent searches */
                    <svg className="size-4 shrink-0 text-ink-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75}>
												<circle cx="12" cy="12" r="9"/>
												<path d="M12 7v5l3 3" strokeLinecap="round" strokeLinejoin="round"/>
											</svg>) : (
                    /* Search icon for case suggestions */
                    <svg className="size-4 shrink-0 text-ink-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75}>
												<circle cx="11" cy="11" r="7.5"/>
												<path d="M17 17l3.5 3.5" strokeLinecap="round"/>
											</svg>)}
										<span className="truncate">{email}</span>
									</li>);
            })}
						</ul>)}
				</form>

				{/* Right side actions */}
				<div className="flex items-center gap-3 ml-auto">
					{/* Plus button */}
					<TooltipProvider delayDuration={400}>
						<Tooltip>
							<TooltipTrigger asChild>
								<button type="button" onClick={() => setAddCaseOpen(true)} className="flex items-center justify-center size-8 rounded-full text-accent hover:bg-accent/10 active:scale-95 transition-all" aria-label="Add case">
									<IconAddCase className="size-6"/>
								</button>
							</TooltipTrigger>
							<TooltipContent>Add case</TooltipContent>
						</Tooltip>
					</TooltipProvider>

					{/* Profile dropdown */}
					<DropdownMenu>
						<DropdownMenuTrigger asChild>
							<button type="button" className="relative size-6 rounded-full overflow-visible hover:ring-accent/40 active:scale-95 transition-all cursor-pointer" aria-label="Profile menu">
								<div className="size-6 rounded-full overflow-hidden ring-2 ring-ink-1/10">
									<img src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=988&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="Profile" className="w-full h-full object-cover"/>
								</div>
								{verified && (<span className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 size-3.5 rounded-full bg-accent flex items-center justify-center ring-2 ring-white">
										<svg viewBox="0 0 12 12" fill="none" className="size-2">
											<path d="M2.5 6L5 8.5L9.5 3.5" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
										</svg>
									</span>)}
							</button>
						</DropdownMenuTrigger>
						<DropdownMenuContent align="end" className="w-40">
							<DropdownMenuItem asChild>
								<Link href="/profile" className="flex items-center gap-2">
									<User className="size-4"/>
									Profile
								</Link>
							</DropdownMenuItem>
							<DropdownMenuItem onClick={() => {
            logout();
            window.location.reload();
        }} className="flex items-center gap-2 text-danger focus:bg-danger/8 [&_svg]:text-danger">
								<LogOut className="size-4 text-danger"/>
								Logout
							</DropdownMenuItem>
						</DropdownMenuContent>
					</DropdownMenu>
				</div>
			</header>

			<AddCaseSheet open={addCaseOpen} onOpenChange={setAddCaseOpen}/>
		</>);
}
