import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import Link from "next/link";
import { authOptions } from "@/lib/authOptions";
import { moodEntryService } from "@/lib/services/moodEntry.service";
import { moodConfigFor, sleepLabelFor, average } from "@/lib/moods";
import { buildInsight } from "@/lib/insights";
import { formatFullDate, formatShortDate, startOfToday } from "@/lib/dates";
import MoodHeader from "@/components/mood/MoodHeader";
import GreetingSection from "@/components/mood/GreetingSection";
import MoodCard from "@/components/mood/MoodCard";
import SleepCard from "@/components/mood/SleepCard";
import ReflectionCard from "@/components/mood/ReflectionCard";
import InsightCard from "@/components/mood/InsightCard";
import TrendsChart, { type TrendPoint } from "@/components/mood/TrendsChart";
import LogMoodLauncher from "@/components/mood/LogMoodLauncher";
import type { LogMoodInput } from "@/lib/validations/mood";

const RECENT_ENTRIES_LIMIT = 7;

export default async function DashboardPage() {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) {
    redirect("/");
  }

  const entries = await moodEntryService.findRecent(session.user.id, RECENT_ENTRIES_LIMIT);

  const todayTime = startOfToday().getTime();
  const todayEntry = entries.find((entry) => entry.date.getTime() === todayTime) ?? null;

  const averageMood = average(entries.map((entry) => entry.mood));
  const averageSleep = average(entries.map((entry) => entry.sleepHours));
  const averageMoodConfig = averageMood === null ? null : moodConfigFor(averageMood);
  const insight = buildInsight(entries);

  const weekAgoTime = todayTime - 6 * 24 * 60 * 60 * 1000;
  const checkInsThisWeek = entries.filter((entry) => entry.date.getTime() >= weekAgoTime).length;
  const streakLabel =
    checkInsThisWeek >= 2 ? `You've checked in ${checkInsThisWeek} of the last 7 days` : null;

  const trendPoints: TrendPoint[] = [...entries].reverse().map((entry) => ({
    id: entry.id,
    dateLabel: formatShortDate(entry.date),
    sleepHours: entry.sleepHours,
    mood: entry.mood,
  }));

  const modalInitialValues: LogMoodInput | null = todayEntry && {
    mood: todayEntry.mood,
    sleepHours: todayEntry.sleepHours,
    reflection: todayEntry.reflection ?? undefined,
    tags: todayEntry.tags as LogMoodInput["tags"],
  };

  return (
    <main className="min-h-screen bg-[#ECE9F8] font-[family-name:var(--font-geist-sans)]">
      <div className="mx-auto flex min-h-screen w-full max-w-md flex-col gap-5 px-5 pb-28 pt-6">
        <MoodHeader
          initial={(session.user.name ?? session.user.email ?? "?").charAt(0).toUpperCase()}
          name={session.user.name ?? "there"}
          email={session.user.email ?? ""}
        />
        <GreetingSection
          name={session.user.name ?? "there"}
          dateLabel={formatFullDate(new Date())}
          streakLabel={streakLabel}
        />
        {todayEntry && <MoodCard mood={todayEntry.mood} />}
        {todayEntry && <SleepCard label={sleepLabelFor(todayEntry.sleepHours)} />}
        {todayEntry?.reflection && (
          <ReflectionCard reflection={todayEntry.reflection} tags={todayEntry.tags} />
        )}
        <LogMoodLauncher todayEntry={modalInitialValues} />
        <InsightCard
          insight={insight}
          averageMoodEmoji={averageMoodConfig?.emoji ?? null}
          averageMoodLabel={averageMoodConfig?.label ?? null}
          averageSleepLabel={averageSleep === null ? null : sleepLabelFor(averageSleep)}
        />
        <TrendsChart points={trendPoints} />
        <Link
          href="/history"
          className="text-center text-sm font-semibold text-[#4D6BFB] hover:underline">
          View full history →
        </Link>
      </div>
    </main>
  );
}
