from datetime import datetime
from typing import Optional, List
from pydantic import BaseModel, Field


# ---------- FAQ schemas ----------

class FAQBase(BaseModel):
    question: str = Field(..., min_length=3, max_length=1000)
    answer: str = Field(..., min_length=1, max_length=5000)
    category: str = Field(default="General", max_length=100)


class FAQCreate(FAQBase):
    pass


class FAQUpdate(BaseModel):
    question: Optional[str] = None
    answer: Optional[str] = None
    category: Optional[str] = None


class FAQOut(FAQBase):
    id: int
    created_at: datetime
    updated_at: datetime

    class Config:
        from_attributes = True


# ---------- Chat schemas ----------

class ChatRequest(BaseModel):
    question: str = Field(..., min_length=1, max_length=1000)


class RelatedQuestion(BaseModel):
    id: int
    question: str
    confidence: float


class ChatResponse(BaseModel):
    answer: str
    matched_question: Optional[str] = None
    faq_id: Optional[int] = None
    category: Optional[str] = None
    confidence: float
    is_confident: bool
    related_questions: List[RelatedQuestion] = []


# ---------- Analytics-lite ----------

class StatsOut(BaseModel):
    total_faqs: int
    total_questions_asked: int
    average_confidence: float
    low_confidence_count: int
    categories: List[str]
    popular_categories: List[dict]
