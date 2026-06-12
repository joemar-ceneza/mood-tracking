"use client";

import { useState } from "react";
import LogMoodModal from "@/components/mood/LogMoodModal";
import { MOODS } from "@/lib/moods";
import type { LogMoodInput } from "@/lib/validations/mood";

interface LogMoodLauncherProps {
  todayEntry: LogMoodInput | null;
}

interface ModalState {
  isOpen: boolean;
  preselectedMood: number | null;
}

const CLOSED: ModalState = { isOpen: false, preselectedMood: null };

export default function LogMoodLauncher({ todayEntry }: LogMoodLauncherProps) {
  const [modalState, setModalState] = useState<ModalState>(CLOSED);

  return (
    <>
      {!todayEntry && (
        <section className="rounded-3xl bg-white p-6 text-center shadow-[0_10px_30px_-12px_rgba(77,107,251,0.25)]">
          <p className="text-sm font-medium text-[#9B97B8]">No check-in yet today</p>
          <p className="mt-1 text-lg font-bold text-[#2D2A45]">How are you feeling?</p>
          <div className="mt-5 flex justify-center gap-2.5">
            {MOODS.map((option) => (
              <button
                key={option.value}
                type="button"
                onClick={() => setModalState({ isOpen: true, preselectedMood: option.value })}
                aria-label={option.label}
                title={option.label}
                className="flex h-14 w-14 items-center justify-center rounded-full bg-[#F1EFFA] text-3xl transition hover:scale-110 hover:cursor-pointer hover:bg-[#E8EDFF]">
                <span aria-hidden="true">{option.emoji}</span>
              </button>
            ))}
          </div>
          <p className="mt-4 text-xs text-[#9B97B8]">Tap a face to start your check-in</p>
        </section>
      )}

      <button
        type="button"
        onClick={() => setModalState({ isOpen: true, preselectedMood: null })}
        className="fixed bottom-6 left-1/2 -translate-x-1/2 rounded-full bg-gradient-to-r from-[#6C8CFF] to-[#4D6BFB] px-7 py-3.5 text-base font-bold text-white shadow-[0_14px_30px_-8px_rgba(77,107,251,0.7)] transition hover:scale-[1.03] hover:cursor-pointer active:scale-[0.98]">
        {todayEntry ? "Update today's check-in" : "+ Check in"}
      </button>

      {modalState.isOpen && (
        <LogMoodModal
          initialValues={todayEntry}
          initialMood={modalState.preselectedMood ?? undefined}
          onClose={() => setModalState(CLOSED)}
        />
      )}
    </>
  );
}
