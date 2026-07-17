"use client";

import { useEffect, useMemo, useState } from "react";
import { Search, ChevronDown, BookOpen } from "lucide-react";
import { api, FAQ } from "@/lib/api";

const PAGE_SIZE = 8;

export default function FaqLibraryPage() {
  const [faqs, setFaqs] = useState<FAQ[]>([]);
  const [categories, setCategories] = useState<string[]>([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [openId, setOpenId] = useState<number | null>(null);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.listCategories().then(setCategories).catch(() => setCategories([]));
  }, []);

  useEffect(() => {
    setLoading(true);
    const handle = setTimeout(() => {
      api
        .listFaqs({ search: search || undefined, category })
        .then((data) => {
          setFaqs(data);
          setPage(1);
        })
        .catch(() => setFaqs([]))
        .finally(() => setLoading(false));
    }, 250);
    return () => clearTimeout(handle);
  }, [search, category]);

  const totalPages = Math.max(1, Math.ceil(faqs.length / PAGE_SIZE));
  const pageItems = useMemo(
    () => faqs.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE),
    [faqs, page]
  );

  return (
    <div className="mx-auto max-w-3xl px-6 py-10">
      <div className="flex items-center gap-2.5 mb-1">
        <BookOpen size={20} className="text-(--color-signal)" />
        <h1 className="font-display text-2xl font-semibold text-(--color-ink)">FAQ Library</h1>
      </div>
      <p className="text-[14px] text-(--color-ink-muted) mb-6">
        Browse the full knowledge base Nimbus matches your questions against.
      </p>

      <div className="flex flex-col sm:flex-row gap-3 mb-5">
        <div className="relative flex-1">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-(--color-ink-faint)" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search FAQs…"
            className="w-full rounded-lg border border-(--color-border) bg-(--color-surface) pl-9 pr-3 py-2.5 text-[14px] text-(--color-ink) placeholder:text-(--color-ink-faint) outline-none focus:border-(--color-signal) transition"
          />
        </div>
        <div className="relative">
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="appearance-none rounded-lg border border-(--color-border) bg-(--color-surface) pl-3 pr-8 py-2.5 text-[14px] text-(--color-ink) outline-none focus:border-(--color-signal) transition cursor-pointer"
          >
            <option value="All">All categories</option>
            {categories.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
          <ChevronDown
            size={14}
            className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-(--color-ink-faint)"
          />
        </div>
      </div>

      {loading ? (
        <div className="flex flex-col gap-2">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="h-14 rounded-xl bg-(--color-border-soft) animate-pulse" />
          ))}
        </div>
      ) : pageItems.length === 0 ? (
        <div className="rounded-xl border border-(--color-border) bg-(--color-surface) px-5 py-10 text-center">
          <p className="text-[14px] text-(--color-ink-muted)">
            No FAQs match &ldquo;{search}&rdquo;. Try a different search or category.
          </p>
        </div>
      ) : (
        <div className="flex flex-col gap-2">
          {pageItems.map((faq) => (
            <div
              key={faq.id}
              className="rounded-xl border border-(--color-border) bg-(--color-surface) overflow-hidden"
            >
              <button
                onClick={() => setOpenId(openId === faq.id ? null : faq.id)}
                className="flex w-full items-center justify-between gap-3 px-4 py-3.5 text-left"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span className="shrink-0 rounded-full bg-(--color-signal-soft) px-2 py-0.5 text-[10.5px] font-mono font-medium text-(--color-signal)">
                    {faq.category}
                  </span>
                  <span className="text-[14px] font-medium text-(--color-ink) truncate">
                    {faq.question}
                  </span>
                </div>
                <ChevronDown
                  size={16}
                  className={`shrink-0 text-(--color-ink-faint) transition-transform ${
                    openId === faq.id ? "rotate-180" : ""
                  }`}
                />
              </button>
              {openId === faq.id && (
                <div className="px-4 pb-4 pt-0.5 animate-fade-up">
                  <p className="text-[13.5px] leading-relaxed text-(--color-ink-muted) border-l-2 border-(--color-signal-soft) pl-3">
                    {faq.answer}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {totalPages > 1 && (
        <div className="flex items-center justify-center gap-1.5 mt-6">
          {Array.from({ length: totalPages }).map((_, i) => (
            <button
              key={i}
              onClick={() => setPage(i + 1)}
              className={`h-7 w-7 rounded-full text-[12.5px] font-mono transition ${
                page === i + 1
                  ? "bg-(--color-signal) text-white"
                  : "text-(--color-ink-muted) hover:bg-(--color-border-soft)"
              }`}
            >
              {i + 1}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
