from sqlalchemy import Column, Integer, String, Float, ForeignKey, JSON, DateTime
from sqlalchemy.orm import relationship
from datetime import datetime
from database import Base

class Track(Base):
    __tablename__ = "tracks"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, index=True)
    average_score = Column(Float)
    created_at = Column(DateTime, default=datetime.utcnow)

    # This links the Track to its multiple Feedback rows
    feedbacks = relationship("Feedback", back_populates="track", cascade="all, delete-orphan")

class Feedback(Base):
    __tablename__ = "feedbacks"

    # FIXED: primary_key=True
    id = Column(Integer, primary_key=True, index=True)
    track_id = Column(Integer, ForeignKey("tracks.id")) # The Foreign Key
    
    agent_persona = Column(String)
    overall_score = Column(Integer)
    
    # We use JSON columns to store lists of strings (pros and cons) easily
    pros = Column(JSON)
    cons = Column(JSON)
    detailed_analysis = Column(String)

    # This links the Feedback back to its parent Track
    track = relationship("Track", back_populates="feedbacks")