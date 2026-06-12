"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { deleteMoodEntryAction } from "@/app/actions/mood.actions";
import { moodConfigFor, sleepLabelFor } from "@/lib/moods";
import LogMoodModal from "@/components/mood/LogMoodModal";
import type { LogMoodInput } from "@/lib/validations/mood";

export interface HistoryEntry {
  id: string;
  dateLabel: string;
  mood: number;
  sleepHours: number;
  reflection: string | null;
  tags: string[];
}

interface HistoryListProps {
  entries: HistoryEntry[];
}

export default function HistoryList({ entries }: HistoryListProps) {
  const router = useRouter();
  const [editingEntry, setEditingEntry] = useState<HistoryEntry | null>(null);
  const [confirmingDeleteId, setConfirmingDeleteId] = useState<string | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleDelete = async (entryId: string) => {
    setError(null);
    setDeletingId(entryId);
    const result = await deleteMoodEntryAction(entryId);
    setDeletingId(null);
    setConfirmingDeleteId(null);

    if (!result.success) {
      setError(result.message);
      return;
    }
    router.refresh();
  };

  if (entries.length === 0) {
    return (
      <section className="rounded-3xl bg-white p-8 text-center shadow-[0_8px_24px_-12px_rgba(45,42,69,0.18)]">
        <span className="text-3xl" aria-hidden="true">
          🗓️
        </span>
        <p className="mt-3 text-sm text-[#6B678A]">No check-ins yet — your history will appear here.</p>
      </section>
    );
  }

  return (
    <div className="space-y-3.5">
      {error && <p className="text-center text-sm text-[#F2545B]">{error}</p>}

      {entries.map((entry) => {
        const moodConfig = moodConfigFor(entry.mood);
        const isConfirmingDelete = confirmingDeleteId === entry.id;
        const isDeleting = deletingId === entry.id;
        return (
          <section key={entry.id} className="rounded-3xl bg-white p-5 shadow-[0_8px_24px_-12px_rgba(45,42,69,0.18)]">
            <div className="flex items-start gap-3.5">
              <div
                className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gradient-to-br ${moodConfig.circleClass}`}>
                <span className="text-2xl" aria-hidden="true">
                  {moodConfig.emoji}
                </span>
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-bold text-[#2D2A45]">{entry.dateLabel}</p>
                <p className="text-xs font-medium text-[#9B97B8]">
                  {moodConfig.label} · Slept {sleepLabelFor(entry.sleepHours).toLowerCase()}
                </p>
              </div>
              <div className="flex shrink-0 gap-2">
                <button
                  type="button"
                  onClick={() => setEditingEntry(entry)}
                  className="rounded-full bg-[#E8EDFF] px-3 py-1.5 text-xs font-semibold text-[#4D6BFB] transition hover:cursor-pointer hover:bg-[#D9E2FF]">
                  Edit
                </button>
                <button
                  type="button"
                  onClick={() => (isConfirmingDelete ? handleDelete(entry.id) : setConfirmingDeleteId(entry.id))}
                  disabled={isDeleting}
                  className={`rounded-full px-3 py-1.5 text-xs font-semibold transition hover:cursor-pointer disabled:opacity-40 ${
                    isConfirmingDelete
                      ? "bg-[#F2545B] text-white hover:bg-[#E04249]"
                      : "bg-[#FDECEC] text-[#F2545B] hover:bg-[#FBDADC]"
                  }`}>
                  {isDeleting ? "Deleting..." : isConfirmingDelete ? "Confirm" : "Delete"}
                </button>
              </div>
            </div>

            {entry.reflection && (
              <p className="mt-3 text-sm leading-relaxed text-[#6B678A]">{entry.reflection}</p>
            )}
            {entry.tags.length > 0 && (
              <div className="mt-2.5 flex flex-wrap gap-2">
                {entry.tags.map((tag) => (
                  <span key={tag} className="rounded-full bg-[#F1EFFA] px-3 py-1 text-xs font-semibold text-[#6B678A]">
                    #{tag}
                  </span>
                ))}
              </div>
            )}
          </section>
        );
      })}

      {editingEntry && (
        <LogMoodModal
          entryId={editingEntry.id}
          initialValues={{
            mood: editingEntry.mood,
            sleepHours: editingEntry.sleepHours,
            reflection: editingEntry.reflection ?? undefined,
            tags: editingEntry.tags as LogMoodInput["tags"],
          }}
          onClose={() => setEditingEntry(null)}
        />
      )}
    </div>
  );
}
