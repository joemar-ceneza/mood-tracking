interface InsightCardProps {
  insight: string | null;
  averageMoodEmoji: string | null;
  averageMoodLabel: string | null;
  averageSleepLabel: string | null;
}

const FALLBACK_INSIGHT = "Check in for a few days and patterns between your sleep and mood will appear here.";

export default function InsightCard({
  insight,
  averageMoodEmoji,
  averageMoodLabel,
  averageSleepLabel,
}: InsightCardProps) {
  return (
    <section className="rounded-3xl bg-gradient-to-br from-[#6C8CFF] to-[#4D6BFB] p-5 text-white shadow-[0_12px_28px_-10px_rgba(77,107,251,0.55)]">
      <p className="text-xs font-semibold uppercase tracking-wide text-white/70">✨ This week</p>
      <p className="mt-2 text-base font-semibold leading-relaxed">{insight ?? FALLBACK_INSIGHT}</p>
      {averageMoodLabel && averageSleepLabel && (
        <p className="mt-3 text-xs font-medium text-white/75">
          Avg mood: {averageMoodEmoji} {averageMoodLabel} &nbsp;·&nbsp; Avg sleep: {averageSleepLabel}
        </p>
      )}
    </section>
  );
}
