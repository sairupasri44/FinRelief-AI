from fastapi import FastAPI, Depends, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
import hashlib

from models import Base, User
from database import engine, get_db
from schemas import UserRegister, UserLogin, AnalyzeRequest, AnalysisResult
from ai import generate_advice
from prediction import run_prediction

# Create tables
Base.metadata.create_all(bind=engine)

app = FastAPI(title="FinRelief AI", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=False,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Simple password hashing using hashlib (no bcrypt dependency issues)
def hash_password(password: str) -> str:
    return hashlib.sha256(password.encode()).hexdigest()

def verify_password(password: str, hashed: str) -> bool:
    return hashlib.sha256(password.encode()).hexdigest() == hashed


@app.get("/")
def home():
    return {"message": "FinRelief AI Backend is running", "status": "ok"}


@app.post("/register")
def register(user: UserRegister, db: Session = Depends(get_db)):
    existing = db.query(User).filter(User.email == user.email).first()
    if existing:
        raise HTTPException(status_code=400, detail="Email is already registered")

    new_user = User(
        username        = user.username,
        email           = user.email,
        hashed_password = hash_password(user.password),
        monthly_income  = user.monthly_income,
        monthly_expenses= user.monthly_expenses
    )
    db.add(new_user)
    db.commit()
    db.refresh(new_user)

    return {
        "message" : "Account created successfully",
        "user_id" : new_user.id,
        "username": new_user.username,
        "email"   : new_user.email
    }


@app.post("/login")
def login(credentials: UserLogin, db: Session = Depends(get_db)):
    user = db.query(User).filter(User.email == credentials.email).first()
    if not user:
        raise HTTPException(status_code=404, detail="User not found. Please register first.")

    if not verify_password(credentials.password, user.hashed_password):
        raise HTTPException(status_code=401, detail="Incorrect password.")

    return {
        "message" : "Login successful",
        "user_id" : user.id,
        "username": user.username,
        "email"   : user.email
    }


@app.post("/analyze", response_model=AnalysisResult)
def analyze(data: AnalyzeRequest):
    prediction = run_prediction(
        income   = data.income,
        debt     = data.debt,
        expenses = data.expenses
    )

    suggestion = generate_advice(
        income         = data.income,
        expenses       = data.expenses,
        debt           = data.debt,
        emi            = data.emi,
        debt_ratio     = prediction["debt_ratio"],
        score          = prediction["financial_score"],
        health         = prediction["health_status"],
        overdue_months = data.overdue_months,
        settlement     = prediction["settlement_percentage"]
    )

    return AnalysisResult(
        debt_ratio             = prediction["debt_ratio"],
        expense_ratio          = prediction["expense_ratio"],
        disposable_income      = prediction["disposable_income"],
        financial_score        = prediction["financial_score"],
        health                 = prediction["health_status"],
        settlement_probability = prediction["settlement_probability"],
        settlement_percentage  = prediction["settlement_percentage"],
        settlement_message     = prediction["settlement_message"],
        suggestion             = suggestion
    )
@app.post("/negotiation")
def generate_negotiation(data: AnalyzeRequest):

    letter = f"""
Subject: Request for Debt Settlement

Dear Sir/Madam,

I am currently facing financial difficulties and am unable to manage my loan repayments comfortably.

My monthly income is ₹{data.income}, and I have outstanding debt of ₹{data.debt}. I sincerely request you to consider my financial situation and allow a debt settlement or a flexible repayment plan.

I assure you that I am committed to clearing my dues and would appreciate your support.

Thank you for your understanding.

Yours faithfully,
Borrower
"""

    return {"letter": letter}
@app.get("/borrower-guidance")
def borrower_guidance():

    return {
        "guidance":[
            "You have the right to request EMI restructuring.",
            "Banks should clearly explain settlement terms.",
            "Debt collectors cannot harass borrowers.",
            "Always ask for written settlement confirmation.",
            "Maintain a monthly budget and avoid unnecessary loans."
        ]
    }
