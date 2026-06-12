"use server";

import { getServerSession } from "next-auth";
import { revalidatePath } from "next/cache";
import { authOptions } from "@/lib/authOptions";
import { moodEntryService } from "@/lib/services/moodEntry.service";
import { LogMoodSchema, type LogMoodInput } from "@/lib/validations/mood";
import type { ActionResult } from "@/types";

export async function logMoodAction(input: LogMoodInput): Promise<ActionResult> {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user?.id) {
      return { success: false, message: "Not authenticated" };
    }

    const parsed = LogMoodSchema.safeParse(input);
    if (!parsed.success) {
      return { success: false, message: "Invalid input" };
    }

    await moodEntryService.upsertToday(session.user.id, parsed.data);
    revalidatePath("/dashboard");
    revalidatePath("/history");
    return { success: true, message: "Mood logged" };
  } catch (err) {
    console.error("[logMoodAction]", err);
    return { success: false, message: "Something went wrong" };
  }
}

export async function updateMoodEntryAction(entryId: string, input: LogMoodInput): Promise<ActionResult> {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user?.id) {
      return { success: false, message: "Not authenticated" };
    }

    const parsed = LogMoodSchema.safeParse(input);
    if (!parsed.success) {
      return { success: false, message: "Invalid input" };
    }

    const updated = await moodEntryService.updateById(session.user.id, entryId, parsed.data);
    if (!updated) {
      return { success: false, message: "Entry not found" };
    }

    revalidatePath("/dashboard");
    revalidatePath("/history");
    return { success: true, message: "Entry updated" };
  } catch (err) {
    console.error("[updateMoodEntryAction]", err);
    return { success: false, message: "Something went wrong" };
  }
}

export async function deleteMoodEntryAction(entryId: string): Promise<ActionResult> {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user?.id) {
      return { success: false, message: "Not authenticated" };
    }

    const deleted = await moodEntryService.deleteById(session.user.id, entryId);
    if (!deleted) {
      return { success: false, message: "Entry not found" };
    }

    revalidatePath("/dashboard");
    revalidatePath("/history");
    return { success: true, message: "Entry deleted" };
  } catch (err) {
    console.error("[deleteMoodEntryAction]", err);
    return { success: false, message: "Something went wrong" };
  }
}
