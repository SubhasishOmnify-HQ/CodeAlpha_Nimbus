"use client";

import { useEffect, useState } from "react";
import { Plus, Pencil, Trash2, X, ShieldCheck, Loader2 } from "lucide-react";
import { api, FAQ } from "@/lib/api";

interface FormState {
  id?: number;
  question: string;
  answer: string;
  category: string;
}

const EMPTY_FORM: FormState = { question: "", answer: "", category: "General" };

export default function AdminPage() {
  const [faqs, setFaqs] = useState<FAQ[]>([]);
  const [categories, setCategories] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [formOpen, setFormOpen] = useState(false);
  const [form, setForm] = useState<FormState>(EMPTY_FORM);
  const [saving, setSaving] = useState(false);
  const [deletingId, setDeletingId] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);

  function refresh() {
    setLoading(true);
    Promise.all([api.listFaqs(), api.listCategories()])
      .then(([f, c]) => {
        setFaqs(f);
        setCategories(c);
      })
      .catch(() => setError("Couldn't reach the Nimbus backend. Is FastAPI running on port 8000?"))
      .finally(() => setLoading(false));
  }

  useEffect(refresh, []);

  function openCreate() {
    setForm(EMPTY_FORM);
    setFormOpen(true);
  }

  function openEdit(faq: FAQ) {
    setForm({ id: faq.id, question: faq.question, answer: faq.answer, category: faq.category });
    setFormOpen(true);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.question.trim() || !form.answer.trim()) return;
    setSaving(true);
    try {
      if (form.id) {
        await api.updateFaq(form.id, {
          question: form.question,
          answer: form.answer,
          category: form.category,
        });
      } else {
        await api.createFaq({ question: form.question, answer: form.answer, category: form.category });
      }
      setFormOpen(false);
      refresh();
    } catch {
      setError("Save failed. Check that the backend is running.");
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(id: number) {
    setDeletingId(id);
    try {
      await api.deleteFaq(id);
      setFaqs((prev) => prev.filter((f) => f.id !== id));
    } catch {
      setError("Delete failed. Check that the backend is running.");
    } finally {
      setDeletingId(null);
    }
  }

  return (
    <div className="mx-auto max-w-4xl px-6 py-10">
      <div className="flex items-center justify-between mb-1">
        <div className="flex items-center gap-2.5">
          <ShieldCheck size={20} className="text-(--color-signal)" />
          <h1 className="font-display text-2xl font-semibold text-(--color-ink)">Admin</h1>
        </div>
        <button
          onClick={openCreate}
          className="flex items-center gap-1.5 rounded-lg bg-(--color-signal) px-3.5 py-2 text-[13px] font-medium text-white hover:brightness-110 transition"
        >
          <Plus size={15} />
          Add FAQ
        </button>
      </div>
      <p className="text-[14px] text-(--color-ink-muted) mb-6">
        Manage the knowledge base. Changes rebuild the matching index immediately.
      </p>

      {error && (
        <div className="mb-4 rounded-lg border border-(--color-danger) bg-(--color-danger-soft) px-4 py-2.5 text-[13px] text-(--color-danger)">
          {error}
        </div>
      )}

      {loading ? (
        <div className="flex flex-col gap-2">
          {Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="h-16 rounded-xl bg-(--color-border-soft) animate-pulse" />
          ))}
        </div>
      ) : (
        <div className="flex flex-col gap-2">
          {faqs.map((faq) => (
            <div
              key={faq.id}
              className="flex items-start justify-between gap-4 rounded-xl border border-(--color-border) bg-(--color-surface) px-4 py-3.5"
            >
              <div className="min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <span className="rounded-full bg-(--color-signal-soft) px-2 py-0.5 text-[10.5px] font-mono font-medium text-(--color-signal)">
                    {faq.category}
                  </span>
                  <span className="text-[11px] font-mono text-(--color-ink-faint)">#{faq.id}</span>
                </div>
                <div className="text-[14px] font-medium text-(--color-ink)">{faq.question}</div>
                <div className="text-[13px] text-(--color-ink-muted) mt-0.5 line-clamp-2">{faq.answer}</div>
              </div>
              <div className="flex shrink-0 items-center gap-1">
                <button
                  onClick={() => openEdit(faq)}
                  className="p-2 rounded-lg text-(--color-ink-muted) hover:bg-(--color-border-soft) hover:text-(--color-signal) transition"
                  aria-label="Edit"
                >
                  <Pencil size={15} />
                </button>
                <button
                  onClick={() => handleDelete(faq.id)}
                  disabled={deletingId === faq.id}
                  className="p-2 rounded-lg text-(--color-ink-muted) hover:bg-(--color-danger-soft) hover:text-(--color-danger) transition"
                  aria-label="Delete"
                >
                  {deletingId === faq.id ? (
                    <Loader2 size={15} className="animate-spin" />
                  ) : (
                    <Trash2 size={15} />
                  )}
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {formOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 px-4"
          onClick={() => setFormOpen(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md rounded-2xl border border-(--color-border) bg-(--color-surface) p-6 shadow-(--shadow-raised) animate-fade-up"
          >
            <div className="flex items-center justify-between mb-5">
              <h2 className="font-display font-semibold text-[16px] text-(--color-ink)">
                {form.id ? "Edit FAQ" : "Add FAQ"}
              </h2>
              <button
                onClick={() => setFormOpen(false)}
                className="p-1 rounded-lg text-(--color-ink-faint) hover:bg-(--color-border-soft)"
              >
                <X size={16} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <Field label="Question">
                <textarea
                  value={form.question}
                  onChange={(e) => setForm({ ...form, question: e.target.value })}
                  rows={2}
                  required
                  className="w-full resize-none rounded-lg border border-(--color-border) bg-(--color-bg) px-3 py-2 text-[14px] text-(--color-ink) outline-none focus:border-(--color-signal) transition"
                />
              </Field>
              <Field label="Answer">
                <textarea
                  value={form.answer}
                  onChange={(e) => setForm({ ...form, answer: e.target.value })}
                  rows={4}
                  required
                  className="w-full resize-none rounded-lg border border-(--color-border) bg-(--color-bg) px-3 py-2 text-[14px] text-(--color-ink) outline-none focus:border-(--color-signal) transition"
                />
              </Field>
              <Field label="Category">
                <input
                  value={form.category}
                  onChange={(e) => setForm({ ...form, category: e.target.value })}
                  list="category-options"
                  required
                  className="w-full rounded-lg border border-(--color-border) bg-(--color-bg) px-3 py-2 text-[14px] text-(--color-ink) outline-none focus:border-(--color-signal) transition"
                />
                <datalist id="category-options">
                  {categories.map((c) => (
                    <option key={c} value={c} />
                  ))}
                </datalist>
              </Field>

              <div className="flex justify-end gap-2 mt-1">
                <button
                  type="button"
                  onClick={() => setFormOpen(false)}
                  className="rounded-lg border border-(--color-border) px-4 py-2 text-[13.5px] font-medium text-(--color-ink-muted) hover:bg-(--color-border-soft) transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="flex items-center gap-1.5 rounded-lg bg-(--color-signal) px-4 py-2 text-[13.5px] font-medium text-white hover:brightness-110 transition disabled:opacity-60"
                >
                  {saving && <Loader2 size={14} className="animate-spin" />}
                  Save
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="flex flex-col gap-1.5">
      <span className="text-[12.5px] font-medium text-(--color-ink-muted)">{label}</span>
      {children}
    </label>
  );
}
