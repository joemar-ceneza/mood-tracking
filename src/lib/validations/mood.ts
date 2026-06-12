import { z } from "zod";
import { MOOD_TAGS, MAX_TAGS_PER_ENTRY } from "@/lib/moods";

export const LogMoodSchema = z.object({
  mood: z.number().int().min(1).max(5),
  sleepHours: z.number().min(0).max(12),
  reflection: z.string().trim().max(500).optional(),
  tags: z.array(z.enum(MOOD_TAGS)).max(MAX_TAGS_PER_ENTRY).default([]),
});

export type LogMoodInput = z.infer<typeof LogMoodSchema>;
