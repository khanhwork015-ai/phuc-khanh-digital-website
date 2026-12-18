interface BrandMarkProps {
  compact?: boolean;
}

export function BrandMark({ compact = false }: BrandMarkProps) {
  return (
    <span className="inline-flex items-center gap-3 select-none">
      <svg
        width="38"
        height="32"
        viewBox="0 0 48 40"
        fill="none"
        aria-hidden="true"
        className="shrink-0"
      >
        <ellipse
          cx="24"
          cy="21"
          rx="20"
          ry="7.5"
          transform="rotate(-14 24 21)"
          stroke="var(--pk-accent)"
          strokeOpacity="0.45"
          strokeWidth="1.25"
        />
        <path
          d="M24 4.5C22.4 4.5 21.1 5.8 21.1 7.4V8.5C15.8 9.8 12.2 14.5 11.7 20.6L10.3 29.8C10.1 31 11 32 12.2 32H35.8C37 32 37.9 31 37.7 29.8L36.3 20.6C35.8 14.5 32.2 9.8 26.9 8.5V7.4C26.9 5.8 25.6 4.5 24 4.5Z"
          fill="var(--pk-accent-muted)"
          stroke="var(--pk-accent)"
          strokeWidth="1.6"
        />
        <path
          d="M17.2 24.5L19.1 15.8H23.1C25 15.8 26.1 16.8 25.7 18.6C25.3 20.4 23.9 21.4 22 21.4H19.6L19 24.5H17.2ZM20 19.9H21.9C22.9 19.9 23.6 19.4 23.8 18.6C24 17.8 23.5 17.3 22.5 17.3H20.6L20 19.9ZM26.5 24.5L28.4 15.8H30.2L29.4 19.6L32.8 15.8H35L31.1 19.9L33.7 24.5H31.6L29.5 20.6L28.9 21.2L28.2 24.5H26.5Z"
          fill="var(--pk-accent)"
        />
        <path
          d="M20.5 33.8C21.2 35.2 22.5 36 24 36C25.5 36 26.8 35.2 27.5 33.8"
          stroke="var(--pk-accent)"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </svg>
      {!compact && (
        <span className="flex flex-col leading-none">
          <span className="text-[15px] font-bold tracking-[0.06em] text-fg uppercase">
            Phúc Khánh
          </span>
          <span className="mt-1 text-[11px] font-medium tracking-[0.22em] text-fg-2 uppercase">
            Digital
          </span>
        </span>
      )}
    </span>
  );
}
