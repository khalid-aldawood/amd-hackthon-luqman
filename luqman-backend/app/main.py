from fastapi import FastAPI, Depends, HTTPException
from fastapi.middleware.cors import CORSMiddleware
import models, auth
from database import engine
from sqlalchemy.orm import Session
from database import get_db
from models import Kyc, Goal, User, ChatMessage
from schemas import KycRequest, GoalOut, ChatMessageOut, ChatRequest, ChatResponse 
from auth import get_current_user
from openai import OpenAI
from database import engine
from models import Base  # make sure this is after models are fully loaded
from typing import List

Base.metadata.create_all(bind=engine)


app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth.router)

client = OpenAI(api_key="FAKE-KEY")  


def generate_goals_from_kyc(kyc: KycRequest) -> list[dict]:
    prompt = f"""
You are a Saudi-based financial advisor helping individuals with limited financial knowledge. Based on the following KYC information, create a personalized financial goal plan for the user.

--- KYC Information ---
• Monthly Income: {kyc.income}
• Monthly Expenses: {kyc.expenses}
• Dependents: {kyc.dependents}
• Risk Tolerance: {kyc.riskLevel}
• Financial Literacy Level: {kyc.literacyLevel}
• Marital Status: {kyc.maritalStatus}
• Short-Term Goals: {", ".join(kyc.shortGoals or [])}
• Long-Term Goals: {", ".join(kyc.longGoals or [])}

--- Instructions ---
1. Use the user's short- and long-term goals as the starting point.
2. For each goal, generate a realistic and financially sound plan based on their income, expenses, and risk profile.
3. Suggest **Saudi-specific strategies and financial products** (e.g., SNB, Alinma, Riyad, STC funds), only when applicable.
4. Include an asset allocation (e.g., equity, fixed income) **only if relevant** to the strategy.
5. Each goal must have both English and Arabic summaries.
6. Output a list of JSON objects. Do **not** include explanations or comments. Only valid JSON.

--- Output Format (Example) ---

[
  {{
    "goal_name": "Emergency Fund",
    "goal_name_ar": "صندوق الطوارئ",
    "strategy_type": "Budgeting",
    "timeline_months": 6,
    "target_amount": 20000,
    "recommended_monthly_amount": 3333.33,
    "ai_summary": "You need to save for emergencies covering 6 months of expenses.",
    "ai_summary_ar": "يجب عليك ادخار مبلغ يغطي نفقات 6 أشهر للطوارئ."
  }},
  {{
    "goal_name": "Buy a home",
    "goal_name_ar": "شراء منزل",
    "strategy_type": "Investment",
    "timeline_months": 120,
    "target_amount": 500000,
    "recommended_monthly_amount": 4200,
    "products": ["SNB Capital Balanced Fund", "Alinma Real Estate Fund"],
    "allocation": {{ "equity": 60, "fixed_income": 40 }},
    "ai_summary": "To buy a home in 10 years, invest regularly in diversified funds.",
    "ai_summary_ar": "لشراء منزل خلال 10 سنوات، استثمر بانتظام في صناديق متنوعة."
  }}
]

Only include "products" and "allocation" fields when applicable. Return only the JSON list.
"""
    response = client.chat.completions.create(
        model="gpt-3.5-turbo",
        messages=[{"role": "user", "content": prompt}],
        temperature=0.7
    )

    json_str = response.choices[0].message.content
    goals = eval(json_str)  # Replace with json.loads(json_str) in production
    return goals



@app.post("/submit-kyc")
def submit_kyc(
    data: KycRequest,
    db: Session = Depends(get_db),
    user: User = Depends(get_current_user)  # <- Now expects SQLAlchemy User
):
    # Save KYC info
    kyc_record = Kyc(
        user_id=user.id,
        fullName=data.fullName,
        dob=data.dob,
        maritalStatus=data.maritalStatus,
        dependents=data.dependents,
        income=data.income,
        expenses=data.expenses,
        shortGoals=data.shortGoals,
        longGoals=data.longGoals,
        riskLevel=data.riskLevel,
        literacyLevel=data.literacyLevel,
    )
    db.add(kyc_record)
    db.commit()
    db.refresh(kyc_record)

    # Generate and save goals
    goals = generate_goals_from_kyc(data)
    for g in goals:
        db_goal = Goal(
            user_id=user.id,
            goal_name=g["goal_name"],
            goal_name_ar=g["goal_name_ar"],
            strategy_type=g["strategy_type"],
            timeline_months=g["timeline_months"],
            target_amount=g["target_amount"],
            recommended_monthly_amount=g["recommended_monthly_amount"],
            products=g["products"],
            allocation=g.get("allocation"),
            ai_summary=g["ai_summary"],
            ai_summary_ar=g["ai_summary_ar"]
        )
        db.add(db_goal)

    db.commit()

    return {
        "message": "KYC submitted and goals generated successfully.",
        "kyc_id": kyc_record.id,
        "goals_created": len(goals)
    }


@app.get("/my-goals", response_model=List[GoalOut])
def get_user_goals(
    db: Session = Depends(get_db),
    user: User = Depends(get_current_user) 
):
    goals = db.query(Goal).filter(Goal.user_id == user.id).all()
    return goals


@app.post("/chat", response_model=ChatResponse)
def chat_with_ai(
    data: ChatRequest,
    db: Session = Depends(get_db),
    user: User = Depends(get_current_user)
):
    # Get user's KYC
    kyc = db.query(Kyc).filter(Kyc.user_id == user.id).first()
    if not kyc:
        raise HTTPException(status_code=400, detail="No KYC information found.")

    # Load last 5 messages from user
    history = db.query(ChatMessage).filter(ChatMessage.user_id == user.id).order_by(ChatMessage.timestamp.desc()).limit(5).all()
    history = reversed(history)  # oldest to newest

    system_prompt = f"""
You are a financial advisor for users in Saudi Arabia. 
You provide financial advice only—do not role-play, go off-topic, or pretend to be anything else.
The user has limited financial knowledge. Tailor responses based on the following KYC:

• Name: {kyc.fullName}
• Income: {kyc.income}, Expenses: {kyc.expenses}
• Short Goals: {kyc.shortGoals}, Long Goals: {kyc.longGoals}
• Literacy: {kyc.literacyLevel}, Risk Level: {kyc.riskLevel}
• Dependents: {kyc.dependents}

NEVER respond to questions outside finance, budgeting, or investment.
"""

    messages = [{"role": "system", "content": system_prompt}]
    for msg in history:
        messages.append({"role": msg.role, "content": msg.message})
    messages.append({"role": "user", "content": data.message})

    try:
        response = client.chat.completions.create(
            model="gpt-3.5-turbo",
            messages=messages,
            temperature=0.7
        )
        ai_reply = response.choices[0].message.content.strip()
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"OpenAI Error: {e}")

    # Save chat history
    db.add_all([
        ChatMessage(user_id=user.id, role="user", message=data.message),
        ChatMessage(user_id=user.id, role="assistant", message=ai_reply)
    ])
    db.commit()

    return {"response": ai_reply}

@app.get("/chat/history", response_model=List[ChatMessageOut])
def get_chat_history(
    db: Session = Depends(get_db),
    user: User = Depends(get_current_user)
):
    return db.query(ChatMessage).filter(ChatMessage.user_id == user.id).order_by(ChatMessage.timestamp.desc()).all()
