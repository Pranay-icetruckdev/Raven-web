'use client';

interface RavenCrestMarkProps {
  size?: number;
  className?: string;
}

export function RavenCrestMark({ size = 36, className = '' }: RavenCrestMarkProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      className={className}
      aria-label="Raven Crest Logo"
    >
      <path
        d="M12 48L28 16L44 12L54 20L40 25L44 38L28 50L12 48Z"
        fill="#17171D"
        stroke="#F4F4F6"
        strokeWidth={2.5}
        strokeLinejoin="round"
      />
      <path d="M28 16L37 29L28 50" stroke="#71717A" strokeWidth={1.6} />
      <circle cx={39} cy={19} r={3} fill="#D42A3A" />
    </svg>
  );
}
