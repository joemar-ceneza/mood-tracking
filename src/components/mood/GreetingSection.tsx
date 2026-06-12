interface GreetingSectionProps {
  name: string;
  dateLabel: string;
  streakLabel?: string | null;
}

export default function GreetingSection({ name, dateLabel, streakLabel }: GreetingSectionProps) {
  return (
    <section className="space-y-1.5">
      <h1 className="text-3xl font-bold tracking-tight text-[#2D2A45]">Hello, {name}!</h1>
      <p className="text-base text-[#6B678A]">How are you feeling today?</p>
      <p className="text-sm font-medium text-[#9B97B8]">{dateLabel}</p>
      {streakLabel && <p className="text-xs font-semibold text-[#4D6BFB]">🌟 {streakLabel}</p>}
    </section>
  );
}
