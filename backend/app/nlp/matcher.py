"""
Similarity matching engine.

Builds a TF-IDF vector space over the (preprocessed) FAQ questions and
matches incoming user questions against it using cosine similarity.
The index is held in memory and rebuilt whenever FAQs change (see
`rebuild()`), so admin edits take effect immediately without a restart.
"""
from typing import List, Optional
from dataclasses import dataclass

from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import cosine_similarity

from app.nlp.preprocess import clean_text

# Below this similarity score we treat the match as "not confident"
# and surface suggestions instead of asserting an answer.
CONFIDENCE_THRESHOLD = 0.35


@dataclass
class IndexedFAQ:
    id: int
    question: str
    answer: str
    category: str


class FAQMatcher:
    def __init__(self):
        self._vectorizer: Optional[TfidfVectorizer] = None
        self._matrix = None
        self._faqs: List[IndexedFAQ] = []

    def rebuild(self, faqs: List[IndexedFAQ]) -> None:
        """Recompute the TF-IDF index from scratch. Call this after any
        FAQ create/update/delete, and once at startup."""
        self._faqs = faqs
        if not faqs:
            self._vectorizer = None
            self._matrix = None
            return

        corpus = [clean_text(f.question) for f in faqs]
        self._vectorizer = TfidfVectorizer(ngram_range=(1, 2), sublinear_tf=True, min_df=1)
        self._matrix = self._vectorizer.fit_transform(corpus)

    def match(self, user_question: str, top_k: int = 5):
        """Return a list of (IndexedFAQ, score) sorted by descending
        cosine similarity, most relevant first."""
        if not self._faqs or self._vectorizer is None:
            return []

        cleaned = clean_text(user_question)
        if not cleaned.strip():
            return []

        query_vec = self._vectorizer.transform([cleaned])
        scores = cosine_similarity(query_vec, self._matrix)[0]

        ranked = sorted(
            zip(self._faqs, scores), key=lambda pair: pair[1], reverse=True
        )
        return ranked[:top_k]


# Single shared instance used across the app (built at startup, rebuilt
# on every FAQ mutation).
matcher = FAQMatcher()
