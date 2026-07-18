"""
Run this once after installing requirements to download the NLTK
corpora used for text preprocessing (tokenizer, stopwords, lemmatizer).

    python download_nltk_data.py
"""
import nltk

PACKAGES = ["punkt", "punkt_tab", "stopwords", "wordnet", "omw-1.4"]

if __name__ == "__main__":
    for pkg in PACKAGES:
        print(f"Downloading '{pkg}'...")
        nltk.download(pkg)
    print("All NLTK data downloaded.")
