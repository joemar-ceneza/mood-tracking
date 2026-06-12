const ordinalSuffix = (day: number): string => {
  if (day >= 11 && day <= 13) return "th";
  switch (day % 10) {
    case 1:
      return "st";
    case 2:
      return "nd";
    case 3:
      return "rd";
    default:
      return "th";
  }
};

/** "Wednesday, April 16th, 2025" */
export const formatFullDate = (date: Date): string => {
  const weekday = date.toLocaleDateString("en-US", { weekday: "long" });
  const month = date.toLocaleDateString("en-US", { month: "long" });
  const day = date.getDate();
  return `${weekday}, ${month} ${day}${ordinalSuffix(day)}, ${date.getFullYear()}`;
};

/** "Apr 16" */
export const formatShortDate = (date: Date): string =>
  date.toLocaleDateString("en-US", { month: "short", day: "numeric" });

/** "Wed, Apr 16, 2025" */
export const formatMediumDate = (date: Date): string =>
  date.toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric", year: "numeric" });

/**
 * The local calendar day encoded as UTC midnight, so "one entry per day"
 * compares equal regardless of the time of day the entry was saved.
 */
export const startOfToday = (): Date => {
  const now = new Date();
  return new Date(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()));
};
