from sqlalchemy import Column, Integer, String, ForeignKey, Text, DateTime, Float, JSON
from sqlalchemy.orm import relationship
from sqlalchemy.dialects.postgresql import ARRAY
from base import Base
from datetime import datetime



class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)
    email = Column(String, unique=True, index=True, nullable=False)
    hashed_password = Column(String, nullable=False)

    # Relationships
    kyc = relationship("Kyc", back_populates="user", uselist=False)
    goals = relationship("Goal", back_populates="user")
    chat_messages = relationship("ChatMessage", back_populates="user", cascade="all, delete-orphan")


class Kyc(Base):
    __tablename__ = "kyc"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"))

    fullName = Column(String)
    dob = Column(String)
    maritalStatus = Column(String)
    dependents = Column(String)
    income = Column(String)
    expenses = Column(String)
    shortGoals = Column(ARRAY(String))
    longGoals = Column(ARRAY(String))
    riskLevel = Column(String)
    literacyLevel = Column(String)

    # Relationship
    user = relationship("User", back_populates="kyc")
    goals = relationship("Goal", back_populates="kyc")


class Goal(Base):
    __tablename__ = "goals"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"))
    kyc_id = Column(Integer, ForeignKey("kyc.id"), nullable=True)

    goal_name = Column(String)
    goal_name_ar = Column(String)
    strategy_type = Column(String)
    timeline_months = Column(Integer)
    target_amount = Column(Float)
    recommended_monthly_amount = Column(Float)
    products = Column(JSON)
    allocation = Column(JSON, nullable=True)
    ai_summary = Column(String)
    ai_summary_ar = Column(String)

    # Relationships
    user = relationship("User", back_populates="goals")
    kyc = relationship("Kyc", back_populates="goals")


class ChatMessage(Base):
    __tablename__ = "chat_messages"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"))
    role = Column(String)  # "user" or "assistant"
    message = Column(Text)
    timestamp = Column(DateTime, default=datetime.utcnow)

    user = relationship("User", back_populates="chat_messages")