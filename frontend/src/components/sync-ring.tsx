"use client";

interface SyncRingProps {
  confidence: number; // 0-100
  size?: number;
  label?: string;
}

export function SyncRing({ confidence, size = 56, label }: SyncRingProps) {
  const clamped = Math.max(0, Math.min(100, confidence));
  const radius = (size - 8) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (clamped / 100) * circumference;

  const color =
    clamped >= 65 ? "var(--color-sync)" : clamped >= 35 ? "var(--color-warn)" : "var(--color-ink-faint)";

  return (
    <div className="flex flex-col items-center gap-1" style={{ width: size }}>
      <div className="relative" style={{ width: size, height: size }}>
        <svg width={size} height={size} className="-rotate-90">
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke="var(--color-border)"
            strokeWidth={4}
          />
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke={color}
            strokeWidth={4}
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            strokeLinecap="round"
            style={{ transition: "stroke-dashoffset 0.5s ease-out, stroke 0.3s" }}
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="font-mono font-medium" style={{ fontSize: size * 0.24, color }}>
            {Math.round(clamped)}
          </span>
        </div>
      </div>
      {label && (
        <span className="font-mono text-[10px] uppercase tracking-wider text-(--color-ink-faint)">
          {label}
        </span>
      )}
    </div>
  );
}
