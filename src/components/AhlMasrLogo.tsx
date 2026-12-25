interface AhlMasrLogoProps {
  inverted?: boolean;
  compact?: boolean;
}

export function AhlMasrLogo({ inverted = false, compact = false }: AhlMasrLogoProps) {
  const mainColor = inverted ? '#ffffff' : '#2b2d42';
  const accentColor = '#d90429';

  return (
    <span
      className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 select-none"
      aria-label="أهل مصر"
    >
      <svg
        width={compact ? '28' : '34'}
        height={compact ? '28' : '34'}
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect width="36" height="36" rx="2" fill={accentColor} />
        <path
          d="M8 25.5L13.5 10H17.2L22.7 25.5H19.1L17.9 21.8H12.7L11.5 25.5H8ZM13.6 18.8H17L15.3 13.6L13.6 18.8Z"
          fill="#ffffff"
        />
        <rect x="24" y="10" width="4" height="15.5" fill="#ffffff" />
      </svg>
      <span
        className={`font-display font-extrabold tracking-tight leading-none ${
          compact ? 'text-[19px]' : 'text-[22px] sm:text-[24px]'
        }`}
        style={{ color: mainColor }}
      >
        أهل <span style={{ color: accentColor }}>مصر</span>
      </span>
    </span>
  );
}
