from typing import List, Optional
from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.orm import Session
from sqlalchemy import or_

from app.database import get_db
from app.models import FAQ
from app.schemas import FAQOut, FAQCreate, FAQUpdate
from app.nlp.matcher import matcher, IndexedFAQ

router = APIRouter(prefix="/api/faqs", tags=["faqs"])


def _rebuild_index(db: Session) -> None:
    """Re-sync the in-memory TF-IDF index with the current DB state."""
    faqs = db.query(FAQ).all()
    matcher.rebuild(
        [IndexedFAQ(id=f.id, question=f.question, answer=f.answer, category=f.category) for f in faqs]
    )


@router.get("", response_model=List[FAQOut])
def list_faqs(
    db: Session = Depends(get_db),
    search: Optional[str] = Query(default=None, description="Keyword search over question/answer"),
    category: Optional[str] = Query(default=None),
):
    query = db.query(FAQ)
    if category and category.lower() != "all":
        query = query.filter(FAQ.category == category)
    if search:
        like = f"%{search}%"
        query = query.filter(or_(FAQ.question.ilike(like), FAQ.answer.ilike(like)))
    return query.order_by(FAQ.category, FAQ.id).all()


@router.get("/categories", response_model=List[str])
def list_categories(db: Session = Depends(get_db)):
    rows = db.query(FAQ.category).distinct().order_by(FAQ.category).all()
    return [r[0] for r in rows]


@router.get("/{faq_id}", response_model=FAQOut)
def get_faq(faq_id: int, db: Session = Depends(get_db)):
    faq = db.query(FAQ).filter(FAQ.id == faq_id).first()
    if not faq:
        raise HTTPException(status_code=404, detail="FAQ not found")
    return faq


@router.post("", response_model=FAQOut, status_code=201)
def create_faq(payload: FAQCreate, db: Session = Depends(get_db)):
    faq = FAQ(question=payload.question, answer=payload.answer, category=payload.category)
    db.add(faq)
    db.commit()
    db.refresh(faq)
    _rebuild_index(db)
    return faq


@router.put("/{faq_id}", response_model=FAQOut)
def update_faq(faq_id: int, payload: FAQUpdate, db: Session = Depends(get_db)):
    faq = db.query(FAQ).filter(FAQ.id == faq_id).first()
    if not faq:
        raise HTTPException(status_code=404, detail="FAQ not found")

    if payload.question is not None:
        faq.question = payload.question
    if payload.answer is not None:
        faq.answer = payload.answer
    if payload.category is not None:
        faq.category = payload.category

    db.commit()
    db.refresh(faq)
    _rebuild_index(db)
    return faq


@router.delete("/{faq_id}", status_code=204)
def delete_faq(faq_id: int, db: Session = Depends(get_db)):
    faq = db.query(FAQ).filter(FAQ.id == faq_id).first()
    if not faq:
        raise HTTPException(status_code=404, detail="FAQ not found")
    db.delete(faq)
    db.commit()
    _rebuild_index(db)
    return None
