import { moodConfigFor } from "@/lib/moods";

interface MoodCardProps {
  mood: number;
}

export default function MoodCard({ mood }: MoodCardProps) {
  const moodConfig = moodConfigFor(mood);

  return (
    <section className="rounded-3xl bg-white p-6 text-center shadow-[0_10px_30px_-12px_rgba(77,107,251,0.25)]">
      <p className="text-sm font-medium text-[#9B97B8]">I&apos;m feeling</p>
      <p className="mt-0.5 text-2xl font-bold text-[#2D2A45]">{moodConfig.label}</p>

      <div
        className={`animate-breathe mx-auto mt-5 flex h-28 w-28 items-center justify-center rounded-full bg-gradient-to-br ${moodConfig.circleClass}`}>
        <span className="text-6xl" aria-hidden="true">
          {moodConfig.emoji}
        </span>
      </div>

      <p className="mx-auto mt-5 max-w-[240px] text-sm italic leading-relaxed text-[#6B678A]">
        &ldquo;{moodConfig.quote}&rdquo;
      </p>
    </section>
  );
}
