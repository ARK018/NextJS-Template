import { IconArrowRight, IconSearch } from "#/components/Icons";
export function ClientSearchBar({ value = "", onChange = () => { }, onSearch, }) {
    const trimmed = value.trim();
    function handleSubmit(e) {
        e.preventDefault();
        if (trimmed)
            onSearch(trimmed);
    }
    return (<form onSubmit={handleSubmit} className="relative flex items-center w-full">
			<div className="absolute left-5 text-ink-1/40">
				<IconSearch width={20} height={20}/>
			</div>
			<input type="email" value={value} onChange={(e) => onChange(e.target.value)} placeholder="Search by email" className="w-full h-14 pl-14 pr-20 rounded-full bg-ink-1/6 text-ink-1 placeholder:text-ink-1/40 focus:outline-none border-transparent border focus:border-accent text-base"/>
			<button type="submit" disabled={!trimmed} className="absolute right-2 h-10 w-16 rounded-full bg-accent text-white flex items-center justify-center disabled:opacity-40 transition-opacity" aria-label="Search">
				<IconArrowRight width={18} height={18} stroke="white"/>
			</button>
		</form>);
}
