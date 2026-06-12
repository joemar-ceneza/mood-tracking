interface SleepCardProps {
  label: string;
}

export default function SleepCard({ label }: SleepCardProps) {
  return (
    <section className="flex items-center gap-3.5 rounded-2xl bg-white p-4 shadow-[0_8px_24px_-12px_rgba(45,42,69,0.18)]">
      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#E8EDFF]">
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" aria-hidden="true">
          <path
            d="M20 13.5A8 8 0 1 1 10.5 4a6.5 6.5 0 0 0 9.5 9.5Z"
            fill="#4D6BFB"
            opacity="0.9"
          />
          <path d="M15 3h4l-4 4h4" stroke="#FFC93C" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
      <div>
        <p className="text-sm font-medium text-[#9B97B8]">Sleep</p>
        <p className="text-base font-bold text-[#2D2A45]">{label}</p>
      </div>
    </section>
  );
}
