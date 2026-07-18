from datetime import datetime
from sqlalchemy import Column, Integer, String, Text, DateTime
from app.database import Base


class FAQ(Base):
    __tablename__ = "faqs"

    id = Column(Integer, primary_key=True, index=True)
    question = Column(Text, nullable=False)
    answer = Column(Text, nullable=False)
    category = Column(String(100), nullable=False, default="General", index=True)
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)


class ChatLog(Base):
    """Stores every question asked so low-confidence / unanswered
    queries can be reviewed later (feeds the analytics-lite endpoint)."""

    __tablename__ = "chat_logs"

    id = Column(Integer, primary_key=True, index=True)
    question = Column(Text, nullable=False)
    matched_faq_id = Column(Integer, nullable=True)
    confidence = Column(Integer, nullable=False, default=0)  # stored as 0-100
    timestamp = Column(DateTime, default=datetime.utcnow)
