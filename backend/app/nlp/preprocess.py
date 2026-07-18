"""
Text preprocessing pipeline using NLTK.

Steps: lowercase -> tokenize -> remove punctuation -> remove stop words
-> lemmatize. The cleaned tokens are what the similarity matcher (see
matcher.py) actually compares, while the raw text is kept for display.
"""
import re
import string
from functools import lru_cache

from nltk.corpus import stopwords
from nltk.stem import WordNetLemmatizer
from nltk.tokenize import word_tokenize

_lemmatizer = WordNetLemmatizer()
_stop_words = set(stopwords.words("english"))

# Keep a few question-defining words even though NLTK marks them as
# stop words — dropping them can conflate very different questions
# (e.g. "how do I..." vs "why do I...").
_KEEP_WORDS = {"not", "no"}
_stop_words = _stop_words - _KEEP_WORDS

_punct_table = str.maketrans("", "", string.punctuation)

# Small synonym map so common abbreviations line up with the vocabulary
# used in the FAQ text (pure lexical matching can't infer "2fa" ==
# "two-factor authentication" on its own).
_SYNONYMS = {
    "2fa": "two factor authentication",
    "mfa": "two factor authentication",
    "otp": "one time password code",
    "pw": "password",
    "pwd": "password",
    "acct": "account",
    "doc": "document file",
    "docs": "document file",
}


def _expand_synonyms(tokens):
    expanded = []
    for tok in tokens:
        replacement = _SYNONYMS.get(tok)
        if replacement:
            expanded.extend(replacement.split())
        else:
            expanded.append(tok)
    return expanded


def clean_text(text: str) -> str:
    """Run the full NLTK preprocessing pipeline and return a cleaned string."""
    text = text.lower().strip()
    text = text.translate(_punct_table)
    text = re.sub(r"\s+", " ", text)

    try:
        tokens = word_tokenize(text)
    except LookupError:
        tokens = text.split()

    tokens = _expand_synonyms(tokens)

    cleaned_tokens = [
        _lemmatizer.lemmatize(tok)
        for tok in tokens
        if tok not in _stop_words and tok.strip()
    ]
    return " ".join(cleaned_tokens)
