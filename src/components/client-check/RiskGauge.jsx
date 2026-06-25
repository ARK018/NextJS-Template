import { zoneColor } from "#/data/client-check";
const CX = 100;
const CY = 105;
const R = 85;
const SW = 10; // stroke width
// 5 zones of 36° each, no gaps. Left (180°) = score 0 = red, Right (0°) = score 5 = dark green
const ZONES = [
    { color: "#ef4444", fromDeg: 180, toDeg: 144 }, // red:        score 0–1
    { color: "#f97316", fromDeg: 144, toDeg: 108 }, // orange:     score 1–2
    { color: "#eab308", fromDeg: 108, toDeg: 72 }, // yellow:     score 2–3
    { color: "#22c55e", fromDeg: 72, toDeg: 36 }, // green:      score 3–4
    { color: "#15803d", fromDeg: 36, toDeg: 0 }, // dark green: score 4–5
];
function toRad(deg) {
    return (deg * Math.PI) / 180;
}
function arcPath(fromDeg, toDeg) {
    const x1 = CX + R * Math.cos(toRad(fromDeg));
    const y1 = CY - R * Math.sin(toRad(fromDeg));
    const x2 = CX + R * Math.cos(toRad(toDeg));
    const y2 = CY - R * Math.sin(toRad(toDeg));
    return `M ${x1.toFixed(2)},${y1.toFixed(2)} A ${R},${R} 0 0,1 ${x2.toFixed(2)},${y2.toFixed(2)}`;
}
// Pre-compute static arc paths — ZONES angles never change
const ZONE_PATHS = ZONES.map(({ fromDeg, toDeg }) => arcPath(fromDeg, toDeg));
export function RiskGauge({ displayScore, bandLabel }) {
    // Low score → left (180°, red), high score → right (0°, dark green)
    const dotAngle = toRad(180 * (1 - displayScore / 5));
    const dotX = CX + R * Math.cos(dotAngle);
    const dotY = CY - R * Math.sin(dotAngle);
    const color = zoneColor(displayScore);
    return (<div className="relative flex items-end self-stretch shrink-0" style={{ width: 240 }}>
			<svg viewBox="0 0 200 110" className="w-full h-auto" preserveAspectRatio="xMidYMax meet" fill="none" aria-label={`Risk score ${displayScore} — ${bandLabel}`}>
				{/* Background track */}
				<path d={`M ${CX - R},${CY} A ${R},${R} 0 0,1 ${CX + R},${CY}`} stroke="currentColor" strokeWidth={SW} strokeLinecap="round" className="text-ink-1/10"/>

				{/* Zone arcs — butt caps for clean zone boundaries */}
				{ZONES.map((zone, i) => (<path key={zone.color} d={ZONE_PATHS[i]} stroke={zone.color} strokeWidth={SW} strokeLinecap="butt"/>))}

				{/* Rounded end caps at leftmost (red) and rightmost (dark green) */}
				<circle cx={CX - R} cy={CY} r={SW / 2} fill="#ef4444"/>
				<circle cx={CX + R} cy={CY} r={SW / 2} fill="#15803d"/>

				{/* Dot indicator — white ring + zone-colored fill */}
				<circle cx={dotX} cy={dotY} r="9" fill="#f2f2f2"/>
				<circle cx={dotX} cy={dotY} r="5" fill={color}/>

				{/* Score value */}
				<text x="100" y="74" textAnchor="middle" fontSize="28" fontWeight="600" fill="currentColor" className="text-ink-1">
					{displayScore.toFixed(1)}
				</text>

				{/* Band label */}
				<text x="100" y="94" textAnchor="middle" fontSize="12" fill="currentColor" opacity="0.6" className="text-ink-1">
					{bandLabel}
				</text>
			</svg>
		</div>);
}
