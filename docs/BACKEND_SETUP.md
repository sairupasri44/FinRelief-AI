# Backend Setup Instructions

## FinRelief AI — FastAPI Backend

---

**Document Type:** Backend Setup & API Documentation
**Project Title:** FinRelief AI — AI Powered Debt Relief and Financial Recovery Platform
**Submission Type:** Internship Project
**Backend Stack:** FastAPI · SQLAlchemy · SQLite · Google Gemini API · Python

---

## Table of Contents

1. [Prerequisites](#1-prerequisites)
2. [Project Folder Structure](#2-project-folder-structure)
3. [Step 1 — Create Virtual Environment](#3-step-1--create-virtual-environment)
4. [Step 2 — Install Dependencies](#4-step-2--install-dependencies)
5. [Step 3 — Create requirements.txt](#5-step-3--create-requirementstxt)
6. [Step 4 — Configure Environment Variables](#6-step-4--configure-environment-variables)
7. [Step 5 — Database Setup](#7-step-5--database-setup)
8. [Step 6 — Models](#8-step-6--models)
9. [Step 7 — Schemas](#9-step-7--schemas)
10. [Step 8 — AI Engine](#10-step-8--ai-engine)
11. [Step 9 — API Endpoints](#11-step-9--api-endpoints)
12. [Step 10 — Run the Server](#12-step-10--run-the-server)
13. [API Endpoints Reference](#13-api-endpoints-reference)
14. [Testing the API](#14-testing-the-api)

---

## 1. Prerequisites

Before starting, ensure these are installed on your system:

| Software   | Version    | Check Command         | Download                        |
|------------|------------|-----------------------|---------------------------------|
| Python     | 3.10+      | `python --version`    | https://www.python.org          |
| pip        | Latest     | `pip --version`       | Bundled with Python             |
| VS Code    | Latest     | —                     | https://code.visualstudio.com   |
| Git        | 2.x+       | `git --version`       | https://git-scm.com             |

---

## 2. Project Folder Structure

```
backend/
├── database.py          # SQLite DB engine and session
├── models.py            # SQLAlchemy ORM table models
├── schemas.py           # Pydantic request/response schemas
├── ai.py                # Google Gemini AI engine
├── main.py              # FastAPI app, all API endpoints
├── .env                 # API keys and config (never commit)
├── .env.example         # Template for .env
├── debt.db              # SQLite database (auto-created)
└── requirements.txt     # All Python dependencies
```

---

## 3. Step 1 — Create Virtual Environment

A virtual environment isolates your project's Python packages from the global system.
This prevents version conflicts between different projects.

```bash
# Navigate to backend folder
cd backend

# Create virtual environment named venv
python -m venv venv

# Activate the virtual environment (Windows)
venv\Scripts\activate

# Activate the virtual environment (Mac / Linux)
source venv/bin/activate
```

After activation, your terminal prompt will show `(venv)` like this:

```
(venv) C:\Users\ASUS\Desktop\AI-Dept-relief\backend>
```

> Always activate the virtual environment before running or installing anything.
> To deactivate later, simply run: `deactivate`

---

## 4. Step 2 — Install Dependencies

Install all required packages one by one or as a group:

```bash
# Core FastAPI packages
pip install fastapi uvicorn

# Database ORM
pip install sqlalchemy

# Data validation
pip install pydantic

# Environment variable loader
pip install python-dotenv

# Google Gemini AI
pip install google-generativeai

# Form data support (needed for FastAPI file/form uploads)
pip install python-multipart

# Password hashing
pip install passlib bcrypt

# CORS middleware (allows React to call this API)
pip install fastapi[all]
```

Or install everything in one command:

```bash
pip install fastapi uvicorn sqlalchemy pydantic python-dotenv google-generativeai python-multipart passlib bcrypt
```

> `sqlite3` does NOT need to be installed separately.
> It is built into Python's standard library and is available automatically.

---

## 5. Step 3 — Create requirements.txt

After installing all packages, generate `requirements.txt` to record exact versions:

```bash
pip freeze > requirements.txt
```

This creates a file listing every installed package with its exact version.
Other developers can then install everything with one command:

```bash
pip install -r requirements.txt
```

Core packages that will appear in your `requirements.txt`:

```
fastapi==0.115.0
uvicorn==0.30.6
sqlalchemy==2.0.51
pydantic==2.12.5
python-dotenv==1.2.2
google-generativeai==0.8.6
python-multipart==0.0.9
passlib==1.7.4
bcrypt==4.0.1
```

---

## 6. Step 4 — Configure Environment Variables

Create a `.env` file inside the `backend/` folder.
This file stores sensitive values like API keys that must never be hardcoded.

```bash
# Create .env file
type nul > .env
```

Add the following content to `.env`:

```env
GEMINI_API_KEY=your_google_gemini_api_key_here
DATABASE_URL=sqlite:///./debt.db
SECRET_KEY=finrelief_secret_key_2024
```

Create `.env.example` as a safe template to share with teammates:

```env
GEMINI_API_KEY=your_key_here
DATABASE_URL=sqlite:///./debt.db
SECRET_KEY=your_secret_key_here
```

Add `.env` to `.gitignore` so it is never pushed to GitHub:

```
# .gitignore
.env
venv/
__pycache__/
*.db
```

> Get your free Gemini API key at: https://aistudio.google.com/app/apikey

---

## 7. Step 5 — Database Setup (`database.py`)

`database.py` creates the SQLite database connection and session factory.
Every API endpoint that reads or writes data uses the session from this file.

```python
# database.py

from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker, declarative_base
from dotenv import load_dotenv
import os

load_dotenv()

DATABASE_URL = os.getenv("DATABASE_URL", "sqlite:///./debt.db")

# Create the database engine
# check_same_thread=False is required for SQLite with FastAPI
engine = create_engine(
    DATABASE_URL,
    connect_args={"check_same_thread": False}
)

# Session factory — creates a new DB session per request
SessionLocal = sessionmaker(
    autocommit=False,
    autoflush=False,
    bind=engine
)

# Base class — all ORM models inherit from this
Base = declarative_base()


# Dependency — injected into route functions to get a DB session
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()
```

**What each part does:**

| Component       | Purpose                                                          |
|-----------------|------------------------------------------------------------------|
| `create_engine` | Opens the connection to `debt.db` SQLite file                    |
| `SessionLocal`  | Factory that creates a fresh DB session for every API request    |
| `Base`          | Parent class all models inherit from to map to DB tables         |
| `get_db()`      | Dependency injected into routes — opens and closes DB safely     |

---

## 8. Step 6 — Models (`models.py`)

Models define the database tables using Python classes.
SQLAlchemy maps each class to a table in `debt.db`.

```python
# models.py

from sqlalchemy import Column, Integer, String, Float, ForeignKey, Text, Boolean
from sqlalchemy.orm import relationship
from database import Base


class User(Base):
    __tablename__ = "users"

    id                = Column(Integer, primary_key=True, index=True)
    username          = Column(String, unique=True, nullable=False)
    email             = Column(String, unique=True, nullable=False)
    hashed_password   = Column(String, nullable=False)
    monthly_income    = Column(Float, default=0.0)
    monthly_expenses  = Column(Float, default=0.0)
    is_active         = Column(Boolean, default=True)

    loans = relationship("Loan", back_populates="user")


class Loan(Base):
    __tablename__ = "loans"

    id                 = Column(Integer, primary_key=True, index=True)
    user_id            = Column(Integer, ForeignKey("users.id"))
    loan_name          = Column(String)
    loan_amount        = Column(Float)
    outstanding_amount = Column(Float)
    emi                = Column(Float)
    interest_rate      = Column(Float)
    overdue_months     = Column(Integer, default=0)
    status             = Column(String, default="Active")

    user    = relationship("User", back_populates="loans")
    history = relationship("AnalysisHistory", back_populates="loan")


class AnalysisHistory(Base):
    __tablename__ = "analysis_history"

    id                    = Column(Integer, primary_key=True, index=True)
    loan_id               = Column(Integer, ForeignKey("loans.id"))
    financial_score       = Column(Float)
    dti_ratio             = Column(Float)
    settlement_percentage = Column(Float)
    ai_advice             = Column(Text)

    loan = relationship("Loan", back_populates="history")
```

---

## 9. Step 7 — Schemas (`schemas.py`)

Schemas define what data shape FastAPI expects in requests and what it returns in responses.
Pydantic validates all incoming data automatically before it reaches the database.

```python
# schemas.py

from pydantic import BaseModel, EmailStr
from typing import Optional


# ── User / Auth Schemas ──

class UserRegister(BaseModel):
    username:         str
    email:            str
    password:         str
    monthly_income:   float
    monthly_expenses: float


class UserLogin(BaseModel):
    email:    str
    password: str


class UserResponse(BaseModel):
    id:               int
    username:         str
    email:            str
    monthly_income:   float
    monthly_expenses: float

    class Config:
        from_attributes = True


# ── Loan Schemas ──

class LoanCreate(BaseModel):
    user_id:            int
    loan_name:          str
    loan_amount:        float
    outstanding_amount: float
    emi:                float
    interest_rate:      float
    overdue_months:     int
    status:             str


class LoanResponse(BaseModel):
    id:                 int
    loan_name:          str
    loan_amount:        float
    outstanding_amount: float
    emi:                float
    status:             str

    class Config:
        from_attributes = True


# ── Analysis Schema ──

class AnalyzeRequest(BaseModel):
    user_id: int


class AnalysisResult(BaseModel):
    financial_score:      float
    dti_ratio:            float
    disposable_income:    float
    settlement_percentage: float
    health_status:        str
    ai_advice:            str
```

---

## 10. Step 8 — AI Engine (`ai.py`)

`ai.py` handles all communication with Google Gemini API.
It builds the financial prompt and returns AI-generated advice.

```python
# ai.py

import google.generativeai as genai
from dotenv import load_dotenv
import os

load_dotenv()

genai.configure(api_key=os.getenv("GEMINI_API_KEY"))
model = genai.GenerativeModel("gemini-1.5-flash")


def generate_financial_advice(
    monthly_income: float,
    monthly_expenses: float,
    total_debt: float,
    disposable_income: float,
    dti_ratio: float,
    financial_score: float,
    overdue_months: int,
    settlement_pct: float
) -> str:

    prompt = f"""
    You are a professional financial advisor specializing in debt relief.

    A borrower has shared their financial data. Analyze it and provide
    personalized, actionable advice in simple language.

    Financial Summary:
    - Monthly Income      : Rs {monthly_income:,.0f}
    - Monthly Expenses    : Rs {monthly_expenses:,.0f}
    - Total Outstanding Debt: Rs {total_debt:,.0f}
    - Disposable Income   : Rs {disposable_income:,.0f}
    - Debt-to-Income Ratio: {dti_ratio:.1f}%
    - Financial Score     : {financial_score:.0f} / 100
    - Overdue Months      : {overdue_months}
    - Estimated Settlement: {settlement_pct:.1f}%

    Please provide:
    1. A brief financial health assessment (2-3 sentences)
    2. Top 3 immediate action steps the borrower should take
    3. A realistic monthly budget recommendation
    4. Specific advice for negotiating with creditors
    5. A motivational closing message

    Keep the language simple, clear, and encouraging.
    """

    try:
        response = model.generate_content(prompt)
        return response.text
    except Exception as e:
        return f"AI advice temporarily unavailable. Please try again. Error: {str(e)}"


def calculate_financial_score(dti_ratio: float, overdue_months: int) -> float:
    score = 100 - (dti_ratio * 0.5) - (overdue_months * 5)
    return round(max(0.0, min(100.0, score)), 2)


def predict_settlement(dti_ratio: float, overdue_months: int) -> float:
    settlement = 60 - (dti_ratio * 0.3) + min(overdue_months * 2, 20)
    return round(max(30.0, min(85.0, settlement)), 2)


def get_health_status(score: float) -> str:
    if score >= 80: return "Excellent"
    if score >= 60: return "Good"
    if score >= 40: return "Fair"
    return "Critical — Immediate Action Required"
```

---

## 11. Step 9 — API Endpoints (`main.py`)

`main.py` is the FastAPI application entry point.
It registers all routes, configures CORS, and initializes the database on startup.

```python
# main.py

from fastapi import FastAPI, Depends, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
from passlib.context import CryptContext

from database import Base, engine, get_db
from models import User, Loan, AnalysisHistory
from schemas import (
    UserRegister, UserLogin, UserResponse,
    LoanCreate, LoanResponse,
    AnalyzeRequest, AnalysisResult
)
from ai import (
    generate_financial_advice,
    calculate_financial_score,
    predict_settlement,
    get_health_status
)

# Create all database tables on startup
Base.metadata.create_all(bind=engine)

app = FastAPI(title="FinRelief AI", version="1.0.0")

# Allow React frontend (localhost:5173) to call this API
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Password hashing utility
pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")


# ─────────────────────────────────────────
# HEALTH CHECK
# ─────────────────────────────────────────

@app.get("/")
def home():
    return {"message": "FinRelief AI Backend is running", "status": "ok"}


# ─────────────────────────────────────────
# REGISTER ENDPOINT
# POST /register
# ─────────────────────────────────────────

@app.post("/register", response_model=UserResponse)
def register(user: UserRegister, db: Session = Depends(get_db)):
    """
    Register a new user.
    - Checks if email already exists
    - Hashes the password before saving
    - Returns the created user object
    """

    # Check if email already registered
    existing = db.query(User).filter(User.email == user.email).first()
    if existing:
        raise HTTPException(status_code=400, detail="Email already registered")

    # Hash the password — never store plain text passwords
    hashed_pw = pwd_context.hash(user.password)

    new_user = User(
        username         = user.username,
        email            = user.email,
        hashed_password  = hashed_pw,
        monthly_income   = user.monthly_income,
        monthly_expenses = user.monthly_expenses
    )

    db.add(new_user)
    db.commit()
    db.refresh(new_user)

    return new_user


# ─────────────────────────────────────────
# LOGIN ENDPOINT
# POST /login
# ─────────────────────────────────────────

@app.post("/login")
def login(credentials: UserLogin, db: Session = Depends(get_db)):
    """
    Login an existing user.
    - Finds user by email
    - Verifies the password against the hashed version
    - Returns user_id and username on success
    """

    # Find user by email
    user = db.query(User).filter(User.email == credentials.email).first()

    if not user:
        raise HTTPException(status_code=404, detail="User not found")

    # Verify password
    if not pwd_context.verify(credentials.password, user.hashed_password):
        raise HTTPException(status_code=401, detail="Incorrect password")

    return {
        "message"  : "Login successful",
        "user_id"  : user.id,
        "username" : user.username,
        "email"    : user.email
    }


# ─────────────────────────────────────────
# ADD LOAN ENDPOINT
# POST /loan
# ─────────────────────────────────────────

@app.post("/loan", response_model=LoanResponse)
def add_loan(loan: LoanCreate, db: Session = Depends(get_db)):
    """
    Add a new loan for a user.
    - Validates user exists
    - Saves loan details to DB
    """

    user = db.query(User).filter(User.id == loan.user_id).first()
    if not user:
        raise HTTPException(status_code=404, detail="User not found")

    new_loan = Loan(
        user_id            = loan.user_id,
        loan_name          = loan.loan_name,
        loan_amount        = loan.loan_amount,
        outstanding_amount = loan.outstanding_amount,
        emi                = loan.emi,
        interest_rate      = loan.interest_rate,
        overdue_months     = loan.overdue_months,
        status             = loan.status
    )

    db.add(new_loan)
    db.commit()
    db.refresh(new_loan)

    return new_loan


# ─────────────────────────────────────────
# GET LOANS ENDPOINT
# GET /loans/{user_id}
# ─────────────────────────────────────────

@app.get("/loans/{user_id}")
def get_loans(user_id: int, db: Session = Depends(get_db)):
    """
    Fetch all loans for a specific user.
    """
    loans = db.query(Loan).filter(Loan.user_id == user_id).all()
    return loans


# ─────────────────────────────────────────
# DELETE LOAN ENDPOINT
# DELETE /loan/{loan_id}
# ─────────────────────────────────────────

@app.delete("/loan/{loan_id}")
def delete_loan(loan_id: int, db: Session = Depends(get_db)):
    """
    Delete a loan record by its ID.
    """
    loan = db.query(Loan).filter(Loan.id == loan_id).first()

    if not loan:
        raise HTTPException(status_code=404, detail="Loan not found")

    db.delete(loan)
    db.commit()
    return {"message": "Loan deleted successfully"}


# ─────────────────────────────────────────
# ANALYZE FINANCIAL DATA ENDPOINT
# POST /analyze
# ─────────────────────────────────────────

@app.post("/analyze", response_model=AnalysisResult)
def analyze(request: AnalyzeRequest, db: Session = Depends(get_db)):
    """
    Full financial analysis for a user.
    Steps:
    1. Fetch user and all their loans from DB
    2. Run financial calculations (DTI, score, disposable income)
    3. Predict settlement percentage
    4. Call Google Gemini API for personalized advice
    5. Save results to analysis_history table
    6. Return complete analysis to frontend
    """

    # Step 1: Fetch user
    user = db.query(User).filter(User.id == request.user_id).first()
    if not user:
        raise HTTPException(status_code=404, detail="User not found")

    # Step 2: Fetch all active loans
    loans = db.query(Loan).filter(Loan.user_id == request.user_id).all()
    if not loans:
        raise HTTPException(status_code=400, detail="No loans found. Please add loans first.")

    # Step 3: Financial Calculations
    total_emi          = sum(loan.emi for loan in loans)
    total_debt         = sum(loan.outstanding_amount for loan in loans)
    max_overdue        = max(loan.overdue_months for loan in loans)
    disposable_income  = user.monthly_income - user.monthly_expenses - total_emi
    dti_ratio          = round((total_emi / user.monthly_income) * 100, 2) if user.monthly_income > 0 else 0

    # Step 4: Score and Settlement Prediction
    financial_score    = calculate_financial_score(dti_ratio, max_overdue)
    settlement_pct     = predict_settlement(dti_ratio, max_overdue)
    health_status      = get_health_status(financial_score)

    # Step 5: Call Gemini AI
    ai_advice = generate_financial_advice(
        monthly_income    = user.monthly_income,
        monthly_expenses  = user.monthly_expenses,
        total_debt        = total_debt,
        disposable_income = disposable_income,
        dti_ratio         = dti_ratio,
        financial_score   = financial_score,
        overdue_months    = max_overdue,
        settlement_pct    = settlement_pct
    )

    # Step 6: Save analysis to history
    for loan in loans:
        history = AnalysisHistory(
            loan_id               = loan.id,
            financial_score       = financial_score,
            dti_ratio             = dti_ratio,
            settlement_percentage = settlement_pct,
            ai_advice             = ai_advice
        )
        db.add(history)
    db.commit()

    # Step 7: Return result
    return AnalysisResult(
        financial_score       = financial_score,
        dti_ratio             = dti_ratio,
        disposable_income     = disposable_income,
        settlement_percentage = settlement_pct,
        health_status         = health_status,
        ai_advice             = ai_advice
    )
```

---

## 12. Step 10 — Run the Server

```bash
# Make sure virtual environment is active
venv\Scripts\activate

# Run the FastAPI development server with auto-reload
uvicorn main:app --reload
```

Expected output:

```
INFO:     Will watch for changes in these directories: ['C:\\...\\backend']
INFO:     Uvicorn running on http://127.0.0.1:8000 (Press CTRL+C to quit)
INFO:     Started reloader process
INFO:     Started server process
INFO:     Waiting for application startup.
INFO:     Application startup complete.
```

| URL                               | Purpose                              |
|-----------------------------------|--------------------------------------|
| `http://127.0.0.1:8000`           | Backend root health check            |
| `http://127.0.0.1:8000/docs`      | Swagger UI — interactive API testing |
| `http://127.0.0.1:8000/redoc`     | ReDoc — clean API documentation      |

> The `--reload` flag restarts the server automatically every time you save a file.
> Remove `--reload` in production deployment.

---

## 13. API Endpoints Reference

| Method | Endpoint           | Request Body          | Response                     | Purpose                        |
|--------|--------------------|-----------------------|------------------------------|--------------------------------|
| GET    | `/`                | None                  | Status message               | Health check                   |
| POST   | `/register`        | UserRegister JSON     | UserResponse object          | Register new user              |
| POST   | `/login`           | UserLogin JSON        | user_id, username, message   | Login existing user            |
| POST   | `/loan`            | LoanCreate JSON       | LoanResponse object          | Add a new loan                 |
| GET    | `/loans/{user_id}` | None                  | List of loans                | Get all loans for a user       |
| DELETE | `/loan/{loan_id}`  | None                  | Success message              | Delete a loan                  |
| POST   | `/analyze`         | AnalyzeRequest JSON   | AnalysisResult with AI advice| Run full financial AI analysis |

---

## 14. Testing the API

### Using Swagger UI (Recommended)

1. Start the server: `uvicorn main:app --reload`
2. Open browser: `http://127.0.0.1:8000/docs`
3. Click any endpoint → click **Try it out** → fill values → click **Execute**

### Sample Request Bodies

**POST /register**
```json
{
  "username": "john_doe",
  "email": "john@example.com",
  "password": "securepass123",
  "monthly_income": 50000,
  "monthly_expenses": 20000
}
```

**POST /login**
```json
{
  "email": "john@example.com",
  "password": "securepass123"
}
```

**POST /loan**
```json
{
  "user_id": 1,
  "loan_name": "Home Loan",
  "loan_amount": 500000,
  "outstanding_amount": 320000,
  "emi": 12000,
  "interest_rate": 8.5,
  "overdue_months": 3,
  "status": "Overdue"
}
```

**POST /analyze**
```json
{
  "user_id": 1
}
```

### Sample Analysis Response
```json
{
  "financial_score": 67.0,
  "dti_ratio": 24.0,
  "disposable_income": 18000.0,
  "settlement_percentage": 54.8,
  "health_status": "Good",
  "ai_advice": "Based on your financial data, your debt-to-income ratio..."
}
```

---

## Common Errors & Fixes

| Error                              | Cause                                | Fix                                        |
|------------------------------------|--------------------------------------|--------------------------------------------|
| `ModuleNotFoundError: fastapi`     | Virtual env not activated            | Run `venv\Scripts\activate`                |
| `Address already in use`           | Port 8000 is busy                    | Run `uvicorn main:app --reload --port 8001`|
| `GEMINI_API_KEY not found`         | `.env` not loaded or key missing     | Check `.env` file has the correct key      |
| `422 Unprocessable Entity`         | Request body fields missing or wrong | Check schema field names and data types    |
| `400 Email already registered`     | Duplicate email in DB                | Use a different email or clear `debt.db`   |
| `401 Incorrect password`           | Wrong password entered               | Check password or re-register              |

---

*Document prepared for Internship Project Submission*
*Project: FinRelief AI — AI Powered Debt Relief and Financial Recovery Platform*
