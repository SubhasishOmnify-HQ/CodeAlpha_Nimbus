<div align="center">

<img src="https://capsule-render.vercel.app/api?type=waving&height=260&color=0:4F46E5,50:06B6D4,100:22C55E&text=Nimbus%20FAQ%20Assistant&fontSize=42&fontColor=ffffff&animation=fadeIn&fontAlignY=38"/>

# ☁️ Nimbus FAQ Assistant

### 🤖 AI-Powered FAQ Chatbot using NLP • FastAPI • Next.js • NLTK • TF-IDF

<p>
An intelligent FAQ assistant that understands natural language,
matches user questions using TF-IDF cosine similarity,
and delivers accurate answers with confidence scoring.
</p>
</div>
# Nimbus FAQ Assistant

A full-stack AI FAQ chatbot: ask a question in plain English, and it's matched
against a knowledge base using real NLP — NLTK preprocessing + TF-IDF cosine
similarity — with a confidence score attached to every answer.

Built as a portfolio-quality implementation of the classic "FAQ chatbot"
brief: collect FAQs → preprocess text → match by similarity → return the best
answer → chat UI. This version wraps that core in a proper full-stack app
(FastAPI backend, Next.js frontend) plus the features that make it feel like
a real product rather than a script.
## 🛠 Tech Stack

<table>
<tr>
<td align="center">
<img src="https://skillicons.dev/icons?i=python"/>
<br>Python
</td>

<td align="center">
<img src="https://skillicons.dev/icons?i=fastapi"/>
<br>FastAPI
</td>

<td align="center">
<img src="https://skillicons.dev/icons?i=nextjs"/>
<br>Next.js
</td>

<td align="center">
<img src="https://skillicons.dev/icons?i=ts"/>
<br>TypeScript
</td>

<td align="center">
<img src="https://skillicons.dev/icons?i=tailwind"/>
<br>Tailwind
</td>

<td align="center">
<img src="https://skillicons.dev/icons?i=git"/>
<br>Git
</td>

</tr>
</table>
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

---

# Folder Structure

Use a colorful tree.

```md
## 📁 Project Structure

```text
📦 ai-faq-assistant
├── 📂 backend
│   ├── 📂 app
│   ├── 📂 api
│   ├── 📂 nlp
│   └── requirements.txt
│
├── 📂 frontend
│   ├── 📂 app
│   ├── 📂 components
│   └── 📂 lib
│
└── README.md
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
<div align="center">

<img src="https://capsule-render.vercel.app/api?type=waving&height=180&section=footer&color=0:6C63FF,50:00C6FF,100:00E676"/>

<h2>☁️ Nimbus FAQ Assistant</h2>

<p>
Building intelligent FAQ experiences with
<b>FastAPI</b>, <b>Next.js</b>, <b>NLTK</b>, and
<b>Machine Learning</b>.
</p>

<br>

<img src="https://skillicons.dev/icons?i=python,fastapi,nextjs,typescript,tailwind,git"/>

</div>
