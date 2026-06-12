interface LogoProps {
  showTitle?: boolean;
}

export default function Logo({ showTitle = true }: LogoProps) {
  return (
    <div className="flex items-center gap-2.5">
      <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#FFD43B] shadow-sm">
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" aria-hidden="true">
          <circle cx="8.5" cy="9.5" r="1.5" fill="#2D2A45" />
          <circle cx="15.5" cy="9.5" r="1.5" fill="#2D2A45" />
          <path
            d="M7.5 14c1 1.8 2.6 2.8 4.5 2.8s3.5-1 4.5-2.8"
            stroke="#2D2A45"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </svg>
      </div>
      {showTitle && <span className="text-lg font-semibold tracking-tight text-[#2D2A45]">Mood tracker</span>}
    </div>
  );
}
