export function LogoMark({ size = 36 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden>
      <defs>
        <linearGradient id="dg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffc46b" />
          <stop offset="1" stopColor="#e8801c" />
        </linearGradient>
      </defs>
      <rect width="48" height="48" rx="14" fill="url(#dg)" />
      <rect x="18" y="9" width="12" height="20" rx="6" fill="#1d1208" />
      <path d="M13 24a11 11 0 0 0 22 0" fill="none" stroke="#1d1208" strokeWidth="3" strokeLinecap="round" />
      <path d="M24 35v4" stroke="#1d1208" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

export function Logo({ className = '' }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <LogoMark />
      <span className="font-display text-[1.35rem] font-extrabold tracking-tight">Dudu</span>
    </span>
  );
}
