import { prisma } from "@/lib/prisma";
import { startOfToday } from "@/lib/dates";
import type { MoodEntry } from "@/types";
import type { LogMoodInput } from "@/lib/validations/mood";

const ENTRY_SELECT = {
  id: true,
  date: true,
  mood: true,
  sleepHours: true,
  reflection: true,
  tags: true,
} as const;

export const moodEntryService = {
  /**
   * Creates today's entry, or overwrites it if the user already checked in —
   * one entry per user per calendar day.
   */
  upsertToday: async (userId: string, input: LogMoodInput): Promise<MoodEntry> => {
    const today = startOfToday();
    const data = {
      mood: input.mood,
      sleepHours: input.sleepHours,
      reflection: input.reflection || null,
      tags: input.tags,
    };

    const entry = await prisma.moodEntry.upsert({
      where: { userId_date: { userId, date: today } },
      update: data,
      create: { userId, date: today, ...data },
      select: ENTRY_SELECT,
    });
    return entry;
  },

  /** Most recent entries first. */
  findRecent: async (userId: string, limit: number): Promise<MoodEntry[]> => {
    const entries = await prisma.moodEntry.findMany({
      where: { userId },
      orderBy: { date: "desc" },
      take: limit,
      select: ENTRY_SELECT,
    });
    return entries;
  },

  /** Updates an entry only if it belongs to the user; returns false otherwise. */
  updateById: async (userId: string, entryId: string, input: LogMoodInput): Promise<boolean> => {
    const result = await prisma.moodEntry.updateMany({
      where: { id: entryId, userId },
      data: {
        mood: input.mood,
        sleepHours: input.sleepHours,
        reflection: input.reflection || null,
        tags: input.tags,
      },
    });
    return result.count > 0;
  },

  /** Deletes an entry only if it belongs to the user; returns false otherwise. */
  deleteById: async (userId: string, entryId: string): Promise<boolean> => {
    const result = await prisma.moodEntry.deleteMany({
      where: { id: entryId, userId },
    });
    return result.count > 0;
  },
};
