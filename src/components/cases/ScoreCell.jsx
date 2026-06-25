import { normalizeScore, zoneColor } from "#/data/client-check";
const BAR_COUNT = 5;
const BAR_HEIGHT = 2;
const BAR_GAP = 0.8;
const BAR_WIDTH = 12;
const TOTAL_HEIGHT = BAR_COUNT * BAR_HEIGHT + (BAR_COUNT - 1) * BAR_GAP;
function ScoreBars({ displayScore }) {
    const color = zoneColor(displayScore);
    const filledCount = Math.round((displayScore / 5) * BAR_COUNT);
    return (<svg width={BAR_WIDTH} height={TOTAL_HEIGHT} viewBox={`0 0 ${BAR_WIDTH} ${TOTAL_HEIGHT}`} fill="none" aria-hidden>
			{Array.from({ length: BAR_COUNT }).map((_, i) => {
            const isFilled = i >= BAR_COUNT - filledCount;
            const y = i * (BAR_HEIGHT + BAR_GAP);
            return (<rect key={i} x="0" y={y} width={BAR_WIDTH} height={BAR_HEIGHT} rx="0.5" fill={color} opacity={isFilled ? 1 : 0.12}/>);
        })}
		</svg>);
}
export function ScoreCell({ score }) {
    const displayScore = normalizeScore(score);
    return (<span className="flex items-center gap-1.5 font-semibold tabular-nums" style={{ color: zoneColor(displayScore) }}>
			<ScoreBars displayScore={displayScore}/>
			{displayScore.toFixed(1)}
		</span>);
}
