from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.database import get_db
from app.models import ChatLog
from app.schemas import ChatRequest, ChatResponse, RelatedQuestion
from app.nlp.matcher import matcher, CONFIDENCE_THRESHOLD

router = APIRouter(prefix="/api/chat", tags=["chat"])

FALLBACK_ANSWER = (
    "I couldn't find a confident match for that in the FAQ knowledge base. "
    "Try rephrasing your question, or take a look at the related questions below."
)


@router.post("", response_model=ChatResponse)
def chat(payload: ChatRequest, db: Session = Depends(get_db)):
    results = matcher.match(payload.question, top_k=5)

    if not results:
        db.add(ChatLog(question=payload.question, matched_faq_id=None, confidence=0))
        db.commit()
        return ChatResponse(
            answer=FALLBACK_ANSWER,
            confidence=0.0,
            is_confident=False,
            related_questions=[],
        )

    best_faq, best_score = results[0]
    is_confident = bool(best_score >= CONFIDENCE_THRESHOLD)

    # Related questions: the next-best matches, excluding the top hit itself.
    related = [
        RelatedQuestion(id=faq.id, question=faq.question, confidence=round(float(score) * 100, 1))
        for faq, score in results[1:]
        if score > 0.05
    ][:4]

    db.add(
        ChatLog(
            question=payload.question,
            matched_faq_id=best_faq.id if is_confident else None,
            confidence=round(best_score * 100),
        )
    )
    db.commit()

    if is_confident:
        return ChatResponse(
            answer=best_faq.answer,
            matched_question=best_faq.question,
            faq_id=best_faq.id,
            category=best_faq.category,
            confidence=round(float(best_score) * 100, 1),
            is_confident=True,
            related_questions=related,
        )

    # Low confidence: don't assert a possibly-wrong answer, but still
    # surface the closest questions so the person can pick one.
    all_candidates = [
        RelatedQuestion(id=faq.id, question=faq.question, confidence=round(float(score) * 100, 1))
        for faq, score in results
        if score > 0.05
    ][:5]

    return ChatResponse(
        answer=FALLBACK_ANSWER,
        confidence=round(float(best_score) * 100, 1),
        is_confident=False,
        related_questions=all_candidates,
    )
