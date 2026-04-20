export default function OptionCard({
  selected,
  onClick,
  title,
  subtitle,
  icon,
  compact = false,
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`group relative text-left w-full rounded-2xl border transition-all duration-300 ${
        compact ? "px-4 py-3" : "px-5 py-5"
      } ${
        selected
          ? "border-ink-900 bg-ink-900 text-[var(--bg)] shadow-[0_10px_30px_-10px_rgba(15,14,12,0.25)]"
          : "border-[var(--line)] bg-white/50 hover:border-ink-900/40 hover:bg-white"
      }`}
    >
      <div className="flex items-start gap-3">
        {icon && (
          <span
            className={`shrink-0 w-9 h-9 rounded-full flex items-center justify-center transition-colors ${
              selected
                ? "bg-[var(--bg)]/15 text-[var(--bg)]"
                : "bg-[var(--bg-soft)] text-ink-700"
            }`}
          >
            {icon}
          </span>
        )}
        <div className="flex-1 min-w-0">
          <div
            className={`font-display text-[18px] leading-tight tracking-tightest ${
              selected ? "text-[var(--bg)]" : "text-ink-900"
            }`}
          >
            {title}
          </div>
          {subtitle && (
            <div
              className={`mt-1 text-[13px] leading-snug ${
                selected ? "text-[var(--bg)]/70" : "text-ink-500"
              }`}
            >
              {subtitle}
            </div>
          )}
        </div>
        {selected && (
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" className="shrink-0 mt-0.5">
            <path d="M5 12l5 5L20 7" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        )}
      </div>
    </button>
  );
}
