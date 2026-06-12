import { moodConfigFor } from "@/lib/moods";

export interface TrendPoint {
  id: string;
  dateLabel: string;
  sleepHours: number;
  mood: number;
}

interface TrendsChartProps {
  points: TrendPoint[];
}

const SLOT_WIDTH = 56;
const CHART_HEIGHT = 172;
const BAR_BASELINE_Y = 142;
const BAR_MAX_HEIGHT = 112;
const BAR_WIDTH = 24;
const MAX_SLEEP_HOURS = 10;
// Mood 1 sits low (y 126), mood 5 high (y 26), overlapping the bar area
const MOOD_LOW_Y = 126;
const MOOD_HIGH_Y = 26;

const moodToY = (mood: number): number => MOOD_LOW_Y - ((mood - 1) / 4) * (MOOD_LOW_Y - MOOD_HIGH_Y);

const slotCenterX = (index: number): number => index * SLOT_WIDTH + SLOT_WIDTH / 2;

export default function TrendsChart({ points }: TrendsChartProps) {
  return (
    <section className="rounded-3xl bg-white p-5 shadow-[0_8px_24px_-12px_rgba(45,42,69,0.18)]">
      <div className="flex items-baseline justify-between">
        <h2 className="text-sm font-semibold text-[#9B97B8]">Mood &amp; sleep trends</h2>
        {points.length > 0 && <p className="text-[10px] font-medium text-[#C0BCD8]">bars = sleep · faces = mood</p>}
      </div>

      {points.length === 0 ? (
        <div className="flex h-44 flex-col items-center justify-center gap-2">
          <span className="text-3xl" aria-hidden="true">
            📊
          </span>
          <p className="text-sm text-[#6B678A]">Your trends will appear here after your first check-ins.</p>
        </div>
      ) : (
        <svg
          viewBox={`0 0 ${points.length * SLOT_WIDTH} ${CHART_HEIGHT}`}
          className="mt-4 h-44 w-full"
          preserveAspectRatio="xMidYMid meet"
          role="img"
          aria-label="Bar chart of sleep hours with mood shown per day">
          {points.map((point, index) => {
            const barHeight = (Math.min(point.sleepHours, MAX_SLEEP_HOURS) / MAX_SLEEP_HOURS) * BAR_MAX_HEIGHT;
            const barTopY = BAR_BASELINE_Y - barHeight;
            const centerX = slotCenterX(index);
            return (
              <g key={point.id}>
                <rect
                  x={centerX - BAR_WIDTH / 2}
                  y={barTopY}
                  width={BAR_WIDTH}
                  height={barHeight}
                  rx={10}
                  fill="#DCE3FE"
                />
                {barHeight >= 28 && (
                  <text
                    x={centerX}
                    y={barTopY + 15}
                    textAnchor="middle"
                    fontSize="9"
                    fontWeight="700"
                    fill="#4D6BFB">
                    {Math.round(point.sleepHours)}h
                  </text>
                )}
                <text x={centerX} y={CHART_HEIGHT - 6} textAnchor="middle" fontSize="10" fontWeight="500" fill="#9B97B8">
                  {point.dateLabel}
                </text>
              </g>
            );
          })}

          {points.length > 1 && (
            <polyline
              points={points.map((point, index) => `${slotCenterX(index)},${moodToY(point.mood)}`).join(" ")}
              fill="none"
              stroke="#CBD0EE"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          )}

          {points.map((point, index) => {
            const centerX = slotCenterX(index);
            const centerY = moodToY(point.mood);
            return (
              <g key={`mood-${point.id}`}>
                <circle cx={centerX} cy={centerY} r={12} fill="white" stroke="#EFEDF8" strokeWidth="1" />
                <text x={centerX} y={centerY + 5} textAnchor="middle" fontSize="14">
                  {moodConfigFor(point.mood).emoji}
                </text>
              </g>
            );
          })}
        </svg>
      )}
    </section>
  );
}
