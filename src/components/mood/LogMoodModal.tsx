"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { logMoodAction, updateMoodEntryAction } from "@/app/actions/mood.actions";
import { MOODS, SLEEP_BUCKETS, MOOD_TAGS, MAX_TAGS_PER_ENTRY, moodConfigFor } from "@/lib/moods";
import type { LogMoodInput } from "@/lib/validations/mood";

interface LogMoodModalProps {
  initialValues: LogMoodInput | null;
  /** Mood pre-selected from the inline selector — skips straight to the sleep step */
  initialMood?: number;
  /** When set, saving updates this existing entry instead of today's check-in */
  entryId?: string;
  onClose: () => void;
}

const STEPS = ["How are you feeling today?", "How much did you sleep last night?", "Reflection of the day"];
const CELEBRATION_DURATION_MS = 2400;

export default function LogMoodModal({ initialValues, initialMood, entryId, onClose }: LogMoodModalProps) {
  const router = useRouter();
  const [step, setStep] = useState(initialMood !== undefined ? 1 : 0);
  const [mood, setMood] = useState<number | null>(initialMood ?? initialValues?.mood ?? null);
  const [isSaved, setIsSaved] = useState(false);
  const [sleepHours, setSleepHours] = useState<number | null>(initialValues?.sleepHours ?? null);
  const [reflection, setReflection] = useState(initialValues?.reflection ?? "");
  const [tags, setTags] = useState<string[]>(initialValues?.tags ?? []);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const isLastStep = step === STEPS.length - 1;

  // Brief pause so the selection highlight is visible before advancing
  const selectMood = (value: number) => {
    setMood(value);
    window.setTimeout(() => setStep(1), 180);
  };

  const selectSleep = (value: number) => {
    setSleepHours(value);
    window.setTimeout(() => setStep(2), 180);
  };

  const toggleTag = (tag: string) => {
    setTags((current) => {
      if (current.includes(tag)) return current.filter((t) => t !== tag);
      if (current.length >= MAX_TAGS_PER_ENTRY) return current;
      return [...current, tag];
    });
  };

  const handleSave = async () => {
    if (mood === null || sleepHours === null) return;

    setError(null);
    setIsSaving(true);
    const payload: LogMoodInput = {
      mood,
      sleepHours,
      reflection: reflection.trim() || undefined,
      tags: tags as LogMoodInput["tags"],
    };
    const result = entryId ? await updateMoodEntryAction(entryId, payload) : await logMoodAction(payload);
    setIsSaving(false);

    if (!result.success) {
      setError(result.message);
      return;
    }
    router.refresh();
    setIsSaved(true);
    window.setTimeout(onClose, CELEBRATION_DURATION_MS);
  };

  if (isSaved && mood !== null) {
    const savedMood = moodConfigFor(mood);
    return (
      <div
        className="fixed inset-0 z-50 flex items-center justify-center bg-[#2D2A45]/50 px-5 backdrop-blur-sm"
        role="dialog"
        aria-modal="true"
        aria-label="Check-in saved">
        <div className="w-full max-w-sm rounded-3xl bg-white p-8 text-center shadow-2xl">
          <div
            className={`animate-pop-in mx-auto flex h-28 w-28 items-center justify-center rounded-full bg-gradient-to-br ${savedMood.circleClass}`}>
            <span className="text-6xl" aria-hidden="true">
              {savedMood.emoji}
            </span>
          </div>
          <p className="mt-5 text-xl font-bold text-[#2D2A45]">{entryId ? "Updated!" : "Checked in!"}</p>
          <p className="mx-auto mt-2 max-w-[240px] text-sm italic leading-relaxed text-[#6B678A]">
            &ldquo;{savedMood.quote}&rdquo;
          </p>
        </div>
      </div>
    );
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#2D2A45]/50 px-5 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Check in">
      <div className="w-full max-w-sm rounded-3xl bg-white p-6 shadow-2xl">
        <div className="flex items-start justify-between">
          <h2 className="text-xl font-bold text-[#2D2A45]">Check in</h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="flex h-8 w-8 items-center justify-center rounded-full bg-[#F1EFFA] text-sm font-semibold text-[#6B678A] transition hover:cursor-pointer hover:bg-[#E4E0F5]">
            ✕
          </button>
        </div>

        <div className="mt-4 flex gap-1.5" aria-label={`Step ${step + 1} of ${STEPS.length}`}>
          {STEPS.map((label, index) => (
            <div
              key={label}
              className={`h-1.5 flex-1 rounded-full ${
                index <= step ? "bg-gradient-to-r from-[#6C8CFF] to-[#4D6BFB]" : "bg-[#E4E0F5]"
              }`}
            />
          ))}
        </div>

        <p className="mt-4 text-sm font-semibold text-[#6B678A]">{STEPS[step]}</p>

        {step === 0 && (
          <div className="mt-3 space-y-2.5">
            {MOODS.map((option) => {
              const isSelected = mood === option.value;
              return (
                <button
                  key={option.value}
                  type="button"
                  onClick={() => selectMood(option.value)}
                  aria-pressed={isSelected}
                  className={`flex w-full items-center gap-3 rounded-2xl border-2 px-4 py-3 text-left transition hover:cursor-pointer ${
                    isSelected
                      ? "border-[#4D6BFB] bg-[#E8EDFF] shadow-[0_4px_14px_-6px_rgba(77,107,251,0.5)]"
                      : "border-[#F1EFFA] bg-[#FBFAFE] hover:border-[#D9D4F0]"
                  }`}>
                  <span className="text-2xl" aria-hidden="true">
                    {option.emoji}
                  </span>
                  <span className="text-base font-semibold text-[#2D2A45]">{option.label}</span>
                </button>
              );
            })}
          </div>
        )}

        {step === 1 && (
          <div className="mt-3 space-y-2.5">
            {SLEEP_BUCKETS.map((bucket) => {
              const isSelected = sleepHours === bucket.value;
              return (
                <button
                  key={bucket.value}
                  type="button"
                  onClick={() => selectSleep(bucket.value)}
                  aria-pressed={isSelected}
                  className={`flex w-full items-center gap-3 rounded-2xl border-2 px-4 py-3 text-left transition hover:cursor-pointer ${
                    isSelected
                      ? "border-[#4D6BFB] bg-[#E8EDFF] shadow-[0_4px_14px_-6px_rgba(77,107,251,0.5)]"
                      : "border-[#F1EFFA] bg-[#FBFAFE] hover:border-[#D9D4F0]"
                  }`}>
                  <span className="text-2xl" aria-hidden="true">
                    💤
                  </span>
                  <span className="text-base font-semibold text-[#2D2A45]">{bucket.label}</span>
                </button>
              );
            })}
          </div>
        )}

        {step === 2 && (
          <div className="mt-3 space-y-4">
            <textarea
              value={reflection}
              onChange={(event) => setReflection(event.target.value)}
              maxLength={500}
              rows={4}
              placeholder="How was your day? (optional)"
              className="w-full resize-none rounded-2xl border-2 border-[#F1EFFA] bg-[#FBFAFE] px-4 py-3 text-sm text-[#2D2A45] placeholder-[#9B97B8] focus:border-[#4D6BFB] focus:outline-none"
            />
            <div>
              <p className="mb-2 text-xs font-semibold text-[#9B97B8]">
                Tags (up to {MAX_TAGS_PER_ENTRY})
              </p>
              <div className="flex flex-wrap gap-2">
                {MOOD_TAGS.map((tag) => {
                  const isSelected = tags.includes(tag);
                  return (
                    <button
                      key={tag}
                      type="button"
                      onClick={() => toggleTag(tag)}
                      aria-pressed={isSelected}
                      className={`rounded-full px-3 py-1.5 text-xs font-semibold transition hover:cursor-pointer ${
                        isSelected
                          ? "bg-gradient-to-r from-[#6C8CFF] to-[#4D6BFB] text-white"
                          : "bg-[#F1EFFA] text-[#6B678A] hover:bg-[#E4E0F5]"
                      }`}>
                      #{tag}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {error && <p className="mt-4 text-center text-sm text-[#F2545B]">{error}</p>}

        {step > 0 && (
          <div className="mt-6 flex gap-3">
            <button
              type="button"
              onClick={() => setStep(step - 1)}
              disabled={isSaving}
              className="flex-1 rounded-2xl bg-[#F1EFFA] py-3.5 text-base font-bold text-[#6B678A] transition hover:cursor-pointer hover:bg-[#E4E0F5] disabled:opacity-40">
              Back
            </button>
            {isLastStep && (
              <button
                type="button"
                onClick={handleSave}
                disabled={isSaving}
                className="flex-1 rounded-2xl bg-gradient-to-r from-[#6C8CFF] to-[#4D6BFB] py-3.5 text-base font-bold text-white shadow-[0_10px_24px_-8px_rgba(77,107,251,0.6)] transition hover:cursor-pointer hover:opacity-95 disabled:cursor-not-allowed disabled:opacity-40">
                {isSaving ? "Saving..." : "Save"}
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
