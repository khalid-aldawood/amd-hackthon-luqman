from pydantic import BaseModel, EmailStr
from typing import Optional, List, Dict
from datetime import datetime


# --------- Auth Schemas ---------
class UserCreate(BaseModel):
    email: EmailStr
    password: str


class UserLogin(BaseModel):
    email: EmailStr
    password: str


class Token(BaseModel):
    access_token: str
    token_type: str = "bearer"


# --------- KYC Input Schema ---------
class KycRequest(BaseModel):
    fullName: Optional[str]
    dob: Optional[str]
    maritalStatus: Optional[str]
    dependents: Optional[str]
    income: Optional[str]
    expenses: Optional[str]
    shortGoals: Optional[List[str]]
    longGoals: Optional[List[str]]
    riskLevel: Optional[str]
    literacyLevel: Optional[str]


# --------- Goal Output Schema ---------
class GoalOut(BaseModel):
    goal_name: Optional[str]
    goal_name_ar: Optional[str]
    strategy_type: Optional[str]
    timeline_months: Optional[int]
    target_amount: Optional[float]
    recommended_monthly_amount: Optional[float]
    products: Optional[List[str]]
    allocation: Optional[Dict[str, int]]  # e.g. {"equity": 60, "fixed_income": 40}
    ai_summary: Optional[str]
    ai_summary_ar: Optional[str]

    class Config:
        orm_mode = True


class ChatRequest(BaseModel):
    message: str

class ChatResponse(BaseModel):
    response: str

class ChatMessageOut(BaseModel):
    role: str
    message: str
    timestamp: datetime
