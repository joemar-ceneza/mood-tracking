import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import Link from "next/link";
import { authOptions } from "@/lib/authOptions";
import { moodEntryService } from "@/lib/services/moodEntry.service";
import { formatMediumDate } from "@/lib/dates";
import MoodHeader from "@/components/mood/MoodHeader";
import HistoryList, { type HistoryEntry } from "@/components/mood/HistoryList";

const HISTORY_LIMIT = 30;

export default async function HistoryPage() {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) {
    redirect("/");
  }

  const entries = await moodEntryService.findRecent(session.user.id, HISTORY_LIMIT);

  const historyEntries: HistoryEntry[] = entries.map((entry) => ({
    id: entry.id,
    dateLabel: formatMediumDate(entry.date),
    mood: entry.mood,
    sleepHours: entry.sleepHours,
    reflection: entry.reflection,
    tags: entry.tags,
  }));

  return (
    <main className="min-h-screen bg-[#ECE9F8] font-[family-name:var(--font-geist-sans)]">
      <div className="mx-auto flex min-h-screen w-full max-w-md flex-col gap-5 px-5 pb-10 pt-6">
        <MoodHeader
          initial={(session.user.name ?? session.user.email ?? "?").charAt(0).toUpperCase()}
          name={session.user.name ?? "there"}
          email={session.user.email ?? ""}
        />

        <section className="space-y-1.5">
          <h1 className="text-3xl font-bold tracking-tight text-[#2D2A45]">History</h1>
          <p className="text-base text-[#6B678A]">Your past check-ins — tap one to edit it.</p>
          <Link href="/dashboard" className="inline-block text-sm font-semibold text-[#4D6BFB] hover:underline">
            ← Back to dashboard
          </Link>
        </section>

        <HistoryList entries={historyEntries} />
      </div>
    </main>
  );
}
