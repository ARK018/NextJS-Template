import { CartesianGrid, Line, LineChart, Tooltip, XAxis, YAxis, } from "recharts";
import { ChartContainer } from "#/components/ui/chart";
const SERIES = [
    { key: "total", label: "All checks", color: "#0b1a3b" },
    { key: "highRisk", label: "High risk", color: "#e86830" },
];
const chartConfig = {
    total: { label: "All checks", color: "#0b1a3b" },
    highRisk: { label: "High risk", color: "#e86830" },
};
function CustomTooltip({ active, payload, label, }) {
    if (!active || !payload?.length)
        return null;
    return (<div className="rounded-lg border border-line bg-surface-1 px-3 py-2 text-xs shadow-lg flex flex-col gap-1.5">
			<p className="font-medium text-ink-1">{label}</p>
			{SERIES.map(({ key, label: name, color }) => {
            const entry = payload.find((p) => p.dataKey === key);
            if (!entry)
                return null;
            return (<div key={key} className="flex items-center gap-2">
						<span className="size-2 rounded-[2px] shrink-0" style={{ backgroundColor: color }}/>
						<span className="text-ink-2 flex-1">{name}</span>
						<span className="font-mono font-medium text-ink-1 tabular-nums">
							{entry.value}
						</span>
					</div>);
        })}
		</div>);
}
export function ChecksChart({ data }) {
    return (<div className="flex flex-col gap-3 flex-1 min-h-0">
			<div className="flex flex-col gap-0.5">
				<p className="text-base font-semibold text-ink-1">Checks performed</p>
				<p className="text-sm text-ink-3">
					Total vs. high-risk checks over time
				</p>
			</div>
			<ChartContainer config={chartConfig} className="flex-1 min-h-0 w-full aspect-auto">
				<LineChart data={data} margin={{ top: 4, right: 4, left: -24, bottom: 0 }}>
					<CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.15)" vertical={false}/>
					<XAxis dataKey="month" tick={{ fontSize: 11, fontWeight: 500, fill: "rgba(0,0,0,0.5)" }} axisLine={false} tickLine={false}/>
					<YAxis hide/>
					<Tooltip content={<CustomTooltip />} cursor={{ stroke: "var(--color-line)", strokeWidth: 1 }}/>
					<Line type="linear" dataKey="total" stroke="#0b1a3b" strokeWidth={2} dot={false}/>
					<Line type="linear" dataKey="highRisk" stroke="#e86830" strokeWidth={2} dot={false}/>
				</LineChart>
			</ChartContainer>
		</div>);
}
