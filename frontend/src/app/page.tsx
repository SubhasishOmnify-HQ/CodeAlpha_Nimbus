"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowRight, Sparkles, ScanText, Radar, LayoutGrid } from "lucide-react";
import { api, Stats } from "@/lib/api";
import { SyncRing } from "@/components/sync-ring";

const FEATURES = [
  {
    icon: ScanText,
    title: "NLTK preprocessing",
    body: "Every question is lowercased, tokenized, stripped of punctuation and stop words, then lemmatized before it's compared to anything.",
  },
  {
    icon: Radar,
    title: "Cosine similarity matching",
    body: "A TF-IDF vector space over the FAQ set finds the closest question by meaning, not just keyword overlap.",
  },
  {
    icon: Sparkles,
    title: "Confidence scoring",
    body: "Every answer ships with a confidence reading. Below the threshold, Nimbus says so instead of guessing.",
  },
  {
    icon: LayoutGrid,
    title: "Full FAQ management",
    body: "Browse, search, and filter the knowledge base — or manage it directly from the admin panel.",
  },
];

export default function HomePage() {
  const [stats, setStats] = useState<Stats | null>(null);

  useEffect(() => {
    api.getStats().then(setStats).catch(() => setStats(null));
  }, []);

  return (
    <div className="mx-auto max-w-5xl px-6 py-14 md:py-20">
      <div className="grid md:grid-cols-[1fr_auto] gap-10 items-center">
        <div className="animate-fade-up">
          <div className="inline-flex items-center gap-1.5 rounded-full border border-(--color-border) bg-(--color-surface) px-3 py-1 text-[12px] font-mono text-(--color-ink-muted) mb-6">
            <span className="h-1.5 w-1.5 rounded-full bg-(--color-sync) animate-pulse-dot" />
            NLP engine online
          </div>
          <h1 className="font-display text-4xl md:text-5xl font-semibold tracking-tight text-(--color-ink) leading-[1.1]">
            Ask Nimbus anything.
            <br />
            <span className="text-(--color-signal)">Get a confident answer.</span>
          </h1>
          <p className="mt-5 text-[16px] text-(--color-ink-muted) max-w-lg leading-relaxed">
            An FAQ assistant built on real NLP: NLTK text preprocessing and TF-IDF cosine
            similarity find the closest matching question, then hand back an answer with a
            measured confidence score.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              href="/chat"
              className="inline-flex items-center gap-2 rounded-lg bg-(--color-signal) px-5 py-2.5 text-[14px] font-medium text-white shadow-(--shadow-card) hover:brightness-110 transition"
            >
              Start chatting
              <ArrowRight size={16} />
            </Link>
            <Link
              href="/faqs"
              className="inline-flex items-center gap-2 rounded-lg border border-(--color-border) bg-(--color-surface) px-5 py-2.5 text-[14px] font-medium text-(--color-ink) hover:bg-(--color-border-soft) transition"
            >
              Browse FAQ library
            </Link>
          </div>
        </div>

        <div className="hidden md:flex flex-col items-center gap-3 rounded-2xl border border-(--color-border) bg-(--color-surface) p-6 shadow-(--shadow-card)">
          <SyncRing confidence={stats ? stats.average_confidence : 94} size={104} />
          <span className="font-mono text-[11px] uppercase tracking-wider text-(--color-ink-faint)">
            Avg. match confidence
          </span>
        </div>
      </div>

      <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-3">
        <StatCard label="FAQs indexed" value={stats?.total_faqs} />
        <StatCard label="Categories" value={stats?.categories.length} />
        <StatCard label="Questions asked" value={stats?.total_questions_asked} />
        <StatCard
          label="Avg. confidence"
          value={stats ? `${Math.round(stats.average_confidence)}%` : undefined}
        />
      </div>

      <div className="mt-16">
        <h2 className="font-display text-xl font-semibold text-(--color-ink) mb-6">
          How it works under the hood
        </h2>
        <div className="grid sm:grid-cols-2 gap-4">
          {FEATURES.map((f) => (
            <div
              key={f.title}
              className="rounded-xl border border-(--color-border) bg-(--color-surface) p-5 shadow-(--shadow-card)"
            >
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-(--color-signal-soft) text-(--color-signal) mb-3">
                <f.icon size={18} />
              </div>
              <h3 className="font-display font-semibold text-[15px] text-(--color-ink) mb-1.5">
                {f.title}
              </h3>
              <p className="text-[13.5px] leading-relaxed text-(--color-ink-muted)">{f.body}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function StatCard({ label, value }: { label: string; value?: string | number }) {
  return (
    <div className="rounded-xl border border-(--color-border) bg-(--color-surface) px-4 py-3.5 shadow-(--shadow-card)">
      <div className="font-mono text-2xl font-medium text-(--color-ink) tabular-nums">
        {value ?? "—"}
      </div>
      <div className="text-[12px] text-(--color-ink-muted) mt-0.5">{label}</div>
    </div>
  );
}
