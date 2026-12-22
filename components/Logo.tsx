/** Temporary wordmark. Replace with the real TimeDrive logo (e.g. an <Image/>) when supplied. */
export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <svg width="32" height="32" viewBox="0 0 32 32" aria-hidden>
        <rect width="32" height="32" rx="9" fill="#FF7A1A" />
        <circle cx="16" cy="16" r="8.5" fill="none" stroke="#0A0F1E" strokeWidth="2.4" />
        <path d="M16 11v5.2l3.4 2" fill="none" stroke="#0A0F1E" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <span className="font-display text-lg font-bold tracking-tight text-white">
        Time<span className="text-brand">Drive</span>
      </span>
    </span>
  );
}
