# Nimbus FAQ Assistant

A full-stack AI FAQ chatbot: ask a question in plain English, and it's matched
against a knowledge base using real NLP — NLTK preprocessing + TF-IDF cosine
similarity — with a confidence score attached to every answer.

Built as a portfolio-quality implementation of the classic "FAQ chatbot"
brief: collect FAQs → preprocess text → match by similarity → return the best
answer → chat UI. This version wraps that core in a proper full-stack app
(FastAPI backend, Next.js frontend) plus the features that make it feel like
a real product rather than a script.

## Features

**Core NLP pipeline**
- Text preprocessing with NLTK: lowercasing, tokenization, punctuation
  stripping, stop-word removal, lemmatization
- Light synonym expansion for common abbreviations (`2fa` → `two factor
  authentication`, etc.)
- TF-IDF vectorization (unigrams + bigrams) with cosine similarity matching
- Configurable confidence threshold — low-confidence matches are surfaced as
  suggestions instead of asserted as answers

**Chat**
- Chat interface with confidence indicator (the "sync ring") on every answer
- Related questions as clickable suggestions
- Copy-answer button, timestamps, typing indicator, auto-scroll, clear chat

**FAQ Library**
- Full-text search, category filtering, pagination, accordion-style browsing

**Admin**
- Add / edit / delete FAQs — the matching index rebuilds immediately, no
  restart needed

**Analytics**
- Total FAQs, questions asked, average confidence, low-confidence count,
  FAQs-per-category breakdown

**UI**
- Light/dark mode, responsive layout, loading and empty states

## Tech stack

| Layer | Tech |
|---|---|
| Frontend | Next.js 16 (App Router), TypeScript, Tailwind CSS v4, lucide-react |
| Backend | FastAPI, SQLAlchemy, Pydantic |
| NLP | NLTK (preprocessing), scikit-learn (TF-IDF + cosine similarity) |
| Database | SQLite (swap the `DATABASE_URL` in `backend/app/database.py` for Postgres in production) |

## Project structure

```
ai-faq-assistant/
├── backend/
│   ├── app/
│   │   ├── main.py           # FastAPI app, startup seeding + index build
│   │   ├── database.py       # SQLAlchemy engine/session
│   │   ├── models.py         # FAQ, ChatLog ORM models
│   │   ├── schemas.py        # Pydantic request/response schemas
│   │   ├── api/
│   │   │   ├── faqs.py       # FAQ CRUD endpoints
│   │   │   ├── chat.py       # /api/chat matching endpoint
│   │   │   └── stats.py      # /api/stats analytics endpoint
│   │   └── nlp/
│   │       ├── preprocess.py # NLTK cleaning pipeline
│   │       ├── matcher.py    # TF-IDF + cosine similarity engine
│   │       └── seed_data.py  # Sample FAQ dataset (30 FAQs, 6 categories)
│   ├── requirements.txt
│   └── download_nltk_data.py
└── frontend/
    └── src/
        ├── app/
        │   ├── page.tsx          # Landing page
        │   ├── chat/page.tsx     # Chat interface
        │   ├── faqs/page.tsx     # FAQ library
        │   ├── admin/page.tsx    # Admin CRUD panel
        │   └── analytics/page.tsx
        ├── components/           # Shared UI (sidebar shell, theme, sync-ring gauge)
        └── lib/api.ts             # Typed API client
```

## Running it locally

You'll need **Python 3.10+** and **Node.js 18+**.

### 1. Backend

```bash
cd backend
python3 -m venv venv
source venv/bin/activate        # Windows: venv\Scripts\activate
pip install -r requirements.txt
python download_nltk_data.py    # one-time download of tokenizer/stopwords/lemmatizer data
uvicorn app.main:app --reload --port 8000
```

The API is now at `http://localhost:8000` (interactive docs at
`http://localhost:8000/docs`). On first run it auto-seeds the database with
30 sample FAQs about a fictional cloud storage product ("Nimbus") across 6
categories: Account, Billing, Storage & Sync, Sharing & Collaboration,
Security, Troubleshooting.

### 2. Frontend

In a second terminal:

```bash
cd frontend
npm install
cp .env.local.example .env.local   # points the app at http://localhost:8000
npm run dev
```

Open `http://localhost:3000`.

Both need to be running at the same time — the frontend calls the backend
directly from the browser.

## How the matching works

1. **Preprocess** — the incoming question and every FAQ question are run
   through the same NLTK pipeline (lowercase → tokenize → strip punctuation →
   remove stop words → lemmatize), plus a small synonym expansion step.
2. **Vectorize** — a `TfidfVectorizer` (unigrams + bigrams) builds a vector
   space over all FAQ questions, rebuilt in memory whenever a FAQ is added,
   edited, or deleted.
3. **Match** — the user's question is vectorized the same way and compared
   against every FAQ question with cosine similarity.
4. **Decide** — if the best score clears `CONFIDENCE_THRESHOLD` (0.35,
   tunable in `backend/app/nlp/matcher.py`), that FAQ's answer is returned
   with the score as a confidence percentage. Below that, Nimbus says it
   isn't confident and surfaces the closest candidates as related questions
   instead of guessing.

This is intentionally pure lexical matching (no ML training step, nothing to
download) — good for a fast, dependency-light, fully explainable baseline.
It won't catch matches with zero shared vocabulary (e.g. "internet access"
vs. "offline mode" — related concepts, no shared words). The natural next
step, also the most common "let's make this smarter" upgrade, is swapping
`TfidfVectorizer` + cosine similarity for sentence embeddings (e.g.
`sentence-transformers`'s `all-MiniLM-L6-v2`) compared the same way — same
matcher interface, just a different vectorizer.

## Ideas for extending this further

These weren't built (kept the scope to a strong local MVP+), but the code is
structured to make them straightforward additions:

- Swap TF-IDF for sentence-transformer embeddings for semantic matching
- User accounts / auth (JWT) if you need per-user chat history
- CSV/Excel import-export for bulk FAQ management
- Multi-language support
- Deploy: frontend → Vercel, backend → Render/Fly.io, DB → managed Postgres
