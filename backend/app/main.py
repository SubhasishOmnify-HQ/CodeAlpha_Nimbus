from contextlib import asynccontextmanager

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.database import Base, engine, SessionLocal
from app.models import FAQ
from app.nlp.matcher import matcher, IndexedFAQ
from app.nlp.seed_data import FAQ_SEED_DATA
from app.api import faqs, chat, stats


def seed_if_empty(db) -> None:
    if db.query(FAQ).count() > 0:
        return
    for item in FAQ_SEED_DATA:
        db.add(FAQ(question=item["question"], answer=item["answer"], category=item["category"]))
    db.commit()


def build_search_index(db) -> None:
    all_faqs = db.query(FAQ).all()
    matcher.rebuild(
        [IndexedFAQ(id=f.id, question=f.question, answer=f.answer, category=f.category) for f in all_faqs]
    )


@asynccontextmanager
async def lifespan(app: FastAPI):
    Base.metadata.create_all(bind=engine)
    db = SessionLocal()
    try:
        seed_if_empty(db)
        build_search_index(db)
    finally:
        db.close()
    yield


app = FastAPI(
    title="AI FAQ Assistant API",
    description="NLP-powered FAQ chatbot backend (NLTK preprocessing + TF-IDF cosine similarity matching).",
    version="1.0.0",
    lifespan=lifespan,
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(faqs.router)
app.include_router(chat.router)
app.include_router(stats.router)


@app.get("/")
def root():
    return {"status": "ok", "service": "AI FAQ Assistant API"}


@app.get("/api/health")
def health():
    return {"status": "healthy"}
