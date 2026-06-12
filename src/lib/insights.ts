import { average, sleepLabelFor } from "@/lib/moods";
import type { MoodEntry } from "@/types";

const MIN_GROUP_SIZE = 2;
const MEANINGFUL_SLEEP_DIFF_HOURS = 1;
const MEANINGFUL_MOOD_SHIFT = 0.75;

/**
 * Turns the recent entries into one plain-language observation.
 * Rules are checked in order of how interesting they are; returns null
 * when there isn't enough data to say anything honest.
 */
export const buildInsight = (entries: MoodEntry[]): string | null => {
  if (entries.length < 2) return null;

  const sleepMoodInsight = compareSleepOnGoodDays(entries);
  if (sleepMoodInsight) return sleepMoodInsight;

  const trendInsight = compareRecentMoodShift(entries);
  if (trendInsight) return trendInsight;

  const bestDay = entries.reduce((best, entry) => (entry.mood > best.mood ? entry : best));
  if (bestDay.mood >= 4) {
    return `Your brightest day this week came with ${sleepLabelFor(bestDay.sleepHours).toLowerCase()} of sleep — worth noticing.`;
  }

  return "Keep checking in — patterns between your sleep and mood will show up here.";
};

const compareSleepOnGoodDays = (entries: MoodEntry[]): string | null => {
  const goodDays = entries.filter((entry) => entry.mood >= 4);
  const otherDays = entries.filter((entry) => entry.mood <= 3);
  if (goodDays.length < MIN_GROUP_SIZE || otherDays.length < MIN_GROUP_SIZE) return null;

  const goodDaySleep = average(goodDays.map((entry) => entry.sleepHours));
  const otherDaySleep = average(otherDays.map((entry) => entry.sleepHours));
  if (goodDaySleep === null || otherDaySleep === null) return null;

  const diff = goodDaySleep - otherDaySleep;
  if (diff >= MEANINGFUL_SLEEP_DIFF_HOURS) {
    const hours = Math.round(diff);
    return `You sleep about ${hours} more hour${hours === 1 ? "" : "s"} on days you feel good — rest seems to lift your mood.`;
  }
  if (diff <= -MEANINGFUL_SLEEP_DIFF_HOURS) {
    return "Your good days this week actually came with less sleep — interesting. Keep an eye on how rest affects you.";
  }
  return null;
};

const compareRecentMoodShift = (entries: MoodEntry[]): string | null => {
  if (entries.length < 4) return null;

  const oldestFirst = [...entries].sort((a, b) => a.date.getTime() - b.date.getTime());
  const half = Math.floor(oldestFirst.length / 2);
  const earlierMood = average(oldestFirst.slice(0, half).map((entry) => entry.mood));
  const recentMood = average(oldestFirst.slice(half).map((entry) => entry.mood));
  if (earlierMood === null || recentMood === null) return null;

  if (recentMood - earlierMood >= MEANINGFUL_MOOD_SHIFT) {
    return "Your mood has been lifting over the past few days — whatever you're doing, it's working.";
  }
  if (earlierMood - recentMood >= MEANINGFUL_MOOD_SHIFT) {
    return "The past few days have felt heavier than earlier this week. Be extra kind to yourself today.";
  }
  return null;
};
