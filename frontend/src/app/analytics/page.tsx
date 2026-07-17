"use client";

import { useEffect, useState } from "react";
import { BarChart3 } from "lucide-react";
import { api, Stats } from "@/lib/api";
import { SyncRing } from "@/components/sync-ring";

export default function AnalyticsPage() {
  const [stats, setStats] = useState<Stats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .getStats()
      .then(setStats)
      .finally(() => setLoading(false));
  }, []);

  const maxCategoryCount = stats
    ? Math.max(1, ...stats.popular_categories.map((c) => c.count))
    : 1;

  return (
    <div className="mx-auto max-w-3xl px-6 py-10">
      <div className="flex items-center gap-2.5 mb-1">
        <BarChart3 size={20} className="text-(--color-signal)" />
        <h1 className="font-display text-2xl font-semibold text-(--color-ink)">Analytics</h1>
      </div>
      <p className="text-[14px] text-(--color-ink-muted) mb-8">
        A live read on how the FAQ knowledge base is being used.
      </p>

      {loading ? (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="h-24 rounded-xl bg-(--color-border-soft) animate-pulse" />
          ))}
        </div>
      ) : !stats ? (
        <div className="rounded-xl border border-(--color-danger) bg-(--color-danger-soft) px-5 py-4 text-[14px] text-(--color-danger)">
          Couldn&apos;t reach the Nimbus backend. Is FastAPI running on port 8000?
        </div>
      ) : (
        <>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-10">
            <MetricCard label="Total FAQs" value={stats.total_faqs} />
            <MetricCard label="Questions asked" value={stats.total_questions_asked} />
            <MetricCard label="Low-confidence hits" value={stats.low_confidence_count} accent="warn" />
            <div className="rounded-xl border border-(--color-border) bg-(--color-surface) p-4 flex items-center gap-3 shadow-(--shadow-card)">
              <SyncRing confidence={stats.average_confidence} size={48} />
              <div>
                <div className="text-[12px] text-(--color-ink-muted)">Avg. confidence</div>
                <div className="font-mono text-[13px] text-(--color-ink)">across all chats</div>
              </div>
            </div>
          </div>

          <h2 className="font-display font-semibold text-[15px] text-(--color-ink) mb-4">
            FAQs by category
          </h2>
          <div className="flex flex-col gap-3">
            {stats.popular_categories.map((c) => (
              <div key={c.category} className="flex items-center gap-3">
                <span className="w-40 shrink-0 text-[13px] text-(--color-ink-muted) truncate">
                  {c.category}
                </span>
                <div className="flex-1 h-2.5 rounded-full bg-(--color-border-soft) overflow-hidden">
                  <div
                    className="h-full rounded-full bg-(--color-signal)"
                    style={{ width: `${(c.count / maxCategoryCount) * 100}%` }}
                  />
                </div>
                <span className="w-6 text-right font-mono text-[12.5px] text-(--color-ink-faint)">
                  {c.count}
                </span>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

function MetricCard({
  label,
  value,
  accent,
}: {
  label: string;
  value: number;
  accent?: "warn";
}) {
  return (
    <div className="rounded-xl border border-(--color-border) bg-(--color-surface) p-4 shadow-(--shadow-card)">
      <div
        className={`font-mono text-2xl font-medium tabular-nums ${
          accent === "warn" ? "text-(--color-warn)" : "text-(--color-ink)"
        }`}
      >
        {value}
      </div>
      <div className="text-[12px] text-(--color-ink-muted) mt-0.5">{label}</div>
    </div>
  );
}
