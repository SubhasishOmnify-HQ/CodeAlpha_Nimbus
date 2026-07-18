from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from sqlalchemy import func

from app.database import get_db
from app.models import FAQ, ChatLog
from app.schemas import StatsOut

router = APIRouter(prefix="/api/stats", tags=["stats"])


@router.get("", response_model=StatsOut)
def get_stats(db: Session = Depends(get_db)):
    total_faqs = db.query(func.count(FAQ.id)).scalar() or 0
    total_questions = db.query(func.count(ChatLog.id)).scalar() or 0
    avg_conf = db.query(func.avg(ChatLog.confidence)).scalar() or 0
    low_conf_count = (
        db.query(func.count(ChatLog.id)).filter(ChatLog.confidence < 35).scalar() or 0
    )
    categories = [r[0] for r in db.query(FAQ.category).distinct().all()]

    popular = (
        db.query(FAQ.category, func.count(FAQ.id).label("count"))
        .group_by(FAQ.category)
        .order_by(func.count(FAQ.id).desc())
        .all()
    )
    popular_categories = [{"category": c, "count": n} for c, n in popular]

    return StatsOut(
        total_faqs=total_faqs,
        total_questions_asked=total_questions,
        average_confidence=round(float(avg_conf), 1),
        low_confidence_count=low_conf_count,
        categories=categories,
        popular_categories=popular_categories,
    )
