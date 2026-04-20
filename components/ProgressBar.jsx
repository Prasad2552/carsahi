export default function ProgressBar({ current, total }) {
  const pct = ((current + 1) / total) * 100;
  return (
    <div className="w-full">
      <div className="flex items-center justify-between mb-3">
        <span className="eyebrow">
          Question {current + 1}
          <span className="mx-1.5 text-ink-300">/</span>
          <span className="text-ink-400">{total}</span>
        </span>
        <span className="eyebrow text-ink-400">{Math.round(pct)}%</span>
      </div>
      <div className="h-[3px] w-full bg-[var(--line)] rounded-full overflow-hidden">
        <div
          className="h-full bg-ink-900 rounded-full transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}
