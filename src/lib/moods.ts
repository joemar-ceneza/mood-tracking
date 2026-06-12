export interface MoodConfig {
  value: number;
  label: string;
  emoji: string;
  barClass: string;
  circleClass: string;
  quote: string;
}

export const MOODS: MoodConfig[] = [
  {
    value: 5,
    label: "Very Happy",
    emoji: "😊",
    barClass: "bg-gradient-to-t from-[#FFC93C] to-[#FFE38A]",
    circleClass: "from-[#FFE066] to-[#FFC93C] shadow-[0_12px_24px_-8px_rgba(255,201,60,0.6)]",
    quote: "When your heart is full, share your light with the world.",
  },
  {
    value: 4,
    label: "Happy",
    emoji: "🙂",
    barClass: "bg-gradient-to-t from-[#2FB36B] to-[#7CDDA8]",
    circleClass: "from-[#7CDDA8] to-[#2FB36B] shadow-[0_12px_24px_-8px_rgba(47,179,107,0.5)]",
    quote: "Happiness grows when you take a moment to notice it.",
  },
  {
    value: 3,
    label: "Neutral",
    emoji: "😐",
    barClass: "bg-gradient-to-t from-[#4D6BFB] to-[#8FA7FF]",
    circleClass: "from-[#8FA7FF] to-[#4D6BFB] shadow-[0_12px_24px_-8px_rgba(77,107,251,0.5)]",
    quote: "Steady days build strong foundations.",
  },
  {
    value: 2,
    label: "Sad",
    emoji: "😔",
    barClass: "bg-gradient-to-t from-[#64748B] to-[#A5B4CB]",
    circleClass: "from-[#A5B4CB] to-[#64748B] shadow-[0_12px_24px_-8px_rgba(100,116,139,0.5)]",
    quote: "Be gentle with yourself — clouds always pass.",
  },
  {
    value: 1,
    label: "Very Sad",
    emoji: "😢",
    barClass: "bg-gradient-to-t from-[#3B4A7A] to-[#7B8AC0]",
    circleClass: "from-[#7B8AC0] to-[#3B4A7A] shadow-[0_12px_24px_-8px_rgba(59,74,122,0.5)]",
    quote: "Even the darkest night ends, and the sun rises again.",
  },
];

const NEUTRAL_MOOD = MOODS[2];

export const moodConfigFor = (value: number): MoodConfig =>
  MOODS.find((mood) => mood.value === Math.round(value)) ?? NEUTRAL_MOOD;

export interface SleepBucket {
  value: number;
  label: string;
}

export const SLEEP_BUCKETS: SleepBucket[] = [
  { value: 9, label: "9+ hours" },
  { value: 7.5, label: "7–8 hours" },
  { value: 5.5, label: "5–6 hours" },
  { value: 3.5, label: "3–4 hours" },
  { value: 1, label: "0–2 hours" },
];

export const sleepLabelFor = (hours: number): string => {
  if (hours >= 8.5) return "9+ Hours";
  if (hours >= 6.5) return "7–8 Hours";
  if (hours >= 4.5) return "5–6 Hours";
  if (hours >= 2.5) return "3–4 Hours";
  return "0–2 Hours";
};

export const MOOD_TAGS = [
  "Grateful",
  "Optimistic",
  "Motivated",
  "Calm",
  "Excited",
  "Tired",
  "Stressed",
  "Anxious",
] as const;

export const MAX_TAGS_PER_ENTRY = 3;

export const average = (values: number[]): number | null =>
  values.length === 0 ? null : values.reduce((sum, value) => sum + value, 0) / values.length;
