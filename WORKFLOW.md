# Project Workflow Documentation

## AI Powered Debt Relief and Financial Recovery Platform

---

**Document Type:** Project Workflow & System Flow Documentation
**Project Title:** AI Powered Debt Relief and Financial Recovery Platform
**Submission Type:** Internship Project
**Technology Stack:** React.js · FastAPI · SQLite · Python · Google Gemini API

---

## Table of Contents

1. [System Architecture Overview](#1-system-architecture-overview)
2. [High-Level Workflow Diagram](#2-high-level-workflow-diagram)
3. [Step-by-Step Workflow](#3-step-by-step-workflow)
4. [API Endpoint Flow](#4-api-endpoint-flow)
5. [Financial Calculation Engine](#5-financial-calculation-engine)
6. [Gemini AI Integration Flow](#6-gemini-ai-integration-flow)
7. [Database Flow](#7-database-flow)
8. [Frontend Dashboard Flow](#8-frontend-dashboard-flow)
9. [Complete Data Flow Summary](#9-complete-data-flow-summary)
10. [Error Handling Flow](#10-error-handling-flow)

---

## 1. System Architecture Overview

The platform follows a 3-tier architecture:

```
┌─────────────────────────────────────────────────────────────┐
│                      TIER 1: FRONTEND                       │
│              React.js (localhost:3000)                      │
│    User Registration · Login · Dashboard · Forms · Charts   │
└─────────────────────┬───────────────────────────────────────┘
                      │  HTTP Requests (axios)
                      │  JSON Data Exchange
                      ▼
┌─────────────────────────────────────────────────────────────┐
│                      TIER 2: BACKEND                        │
│              FastAPI + Python (localhost:8000)              │
│   API Routes · Financial Engine · Gemini AI · Calculation   │
└─────────────────────┬───────────────────────────────────────┘
                      │  SQLAlchemy ORM
                      │  Read / Write Operations
                      ▼
┌─────────────────────────────────────────────────────────────┐
│                      TIER 3: DATABASE                       │
│                   SQLite (debt.db)                          │
│         Borrowers · Loans · NegotiationHistory              │
└─────────────────────────────────────────────────────────────┘
```

---

## 2. High-Level Workflow Diagram

```mermaid
flowchart TD
    A([🧑 User Opens Platform]) --> B[Registration / Login Page]
    B --> C{New User?}
    C -- Yes --> D[Fill Registration Form\nName · Email · Password]
    C -- No --> E[Login with Email & Password]
    D --> F[Account Created in SQLite DB]
    F --> E
    E --> G[User Dashboard Loaded]
    G --> H[Enter Financial Data\nIncome · Debt · Expenses · Loan Details]
    H --> I[React sends POST Request\nvia axios to FastAPI]
    I --> J[FastAPI receives & validates data\nvia Pydantic Schemas]
    J --> K[Data saved to SQLite\nBorrower + Loan Tables]
    K --> L[Financial Calculation Engine\nDebt Ratio · Disposable Income · EMI Check]
    L --> M[Settlement Prediction Module\nCalculate Settlement Percentage]
    M --> N[Google Gemini API Called\nwith Financial Context Prompt]
    N --> O[Gemini Generates\nPersonalized Financial Advice]
    O --> P[FastAPI Returns JSON Response\nScore · Settlement · AI Advice]
    P --> Q[React Dashboard Renders Results]
    Q --> R([📊 User Views Financial Report\nCharts · Score · Recovery Plan])
```

---

## 3. Step-by-Step Workflow

---

### STEP 1 — User Registration

**Layer:** Frontend (React.js)

The user lands on the platform homepage and clicks **Register**.
A form is displayed asking for:

| Field            | Type     | Validation                     |
|------------------|----------|--------------------------------|
| Full Name        | Text     | Required, min 3 characters     |
| Email Address    | Email    | Required, valid email format   |
| Monthly Income   | Number   | Required, must be > 0          |
| Monthly Expenses | Number   | Required, must be > 0          |
| Password         | Password | Required, min 8 characters     |

**What happens internally:**
- React captures form data using `useState` hooks
- On submit, axios sends a `POST` request to `http://localhost:8000/borrower`
- FastAPI validates the data using the `BorrowerCreate` Pydantic schema
- A new `Borrower` record is created and saved in the `borrowers` table in `debt.db`
- The API returns the created borrower object with a unique `id`

```
React Form  →  POST /borrower  →  FastAPI  →  SQLite (borrowers table)
                                                       ↓
                                              Returns borrower_id
```

---

### STEP 2 — User Login

**Layer:** Frontend (React.js) + Backend (FastAPI)

The returning user enters their email and password.

**What happens internally:**
- React sends credentials to the FastAPI authentication endpoint
- FastAPI queries the `borrowers` table for the matching email
- On successful match, a session token or borrower ID is returned
- React stores the `borrower_id` in `localStorage` or context state
- The user is redirected to their personal dashboard

```
Login Form  →  POST /login  →  FastAPI queries DB  →  Returns borrower_id
                                                               ↓
                                                   React stores session
```

---

### STEP 3 — Entering Income, Debt & Expenses

**Layer:** Frontend (React.js)

After login, the user is presented with a **Financial Data Form** to enter loan details.

| Field               | Type    | Description                          |
|---------------------|---------|--------------------------------------|
| Loan Name           | Text    | e.g., Home Loan, Car Loan            |
| Loan Amount         | Float   | Original loan amount                 |
| Outstanding Amount  | Float   | Remaining balance to be paid         |
| Monthly EMI         | Float   | Current monthly installment          |
| Interest Rate       | Float   | Annual interest rate (%)             |
| Overdue Months      | Integer | Number of months payment is overdue  |
| Loan Status         | Select  | Active / Overdue / Closed            |

The user can add **multiple loans** for a complete financial picture.

---

### STEP 4 — Sending Data to FastAPI Backend

**Layer:** Frontend → Backend

When the user submits the loan form:

```javascript
// React axios call
axios.post("http://localhost:8000/loan", {
    borrower_id: borrower_id,
    loan_name: "Home Loan",
    loan_amount: 500000,
    outstanding_amount: 320000,
    emi: 12000,
    interest_rate: 8.5,
    overdue_months: 3,
    status: "Overdue"
})
```

**FastAPI receives the request:**
- The `LoanCreate` Pydantic schema validates all fields and their data types
- If validation fails, FastAPI automatically returns a `422 Unprocessable Entity` error with details
- If validation passes, the data flows to the database layer

```
React POST /loan  →  Pydantic LoanCreate Schema Validation
                              ↓
                    Validation Passed?
                    YES → Save to loans table
                    NO  → Return 422 error to React
```

---

### STEP 5 — Financial Calculation Engine

**Layer:** Backend (Python Logic)

Once loan data is saved, the backend triggers the financial calculation engine.
The following metrics are computed:

#### 5.1 Disposable Income

```
Disposable Income = Monthly Income − Monthly Expenses − Total EMI Payments
```

#### 5.2 Debt-to-Income Ratio (DTI)

```
DTI Ratio (%) = (Total Monthly Debt Payments / Monthly Income) × 100

Interpretation:
  DTI < 20%   → Healthy   (Green)
  DTI 20–40%  → Moderate  (Yellow)
  DTI > 40%   → Critical  (Red)
```

#### 5.3 Financial Health Score (0–100)

```
Financial Score = 100 − (DTI × 0.5) − (Overdue Months × 5)

Score Range:
  80–100  → Excellent Financial Health
  60–79   → Good — Minor attention needed
  40–59   → Fair — Debt management recommended
  0–39    → Critical — Immediate action required
```

#### 5.4 Overdue Penalty Factor

```
Penalty = Overdue Months × Interest Rate × Outstanding Amount / 1200
```

All calculated values are returned as a structured dictionary and passed to the Settlement Prediction module.

---

### STEP 6 — Settlement Prediction

**Layer:** Backend (Python / scikit-learn)

The settlement module predicts the **best possible debt settlement percentage** a borrower can negotiate with creditors.

#### Settlement Logic

```
Settlement % = Base Rate − DTI Adjustment + Overdue Bonus

Where:
  Base Rate         = 60%   (standard settlement starting point)
  DTI Adjustment    = DTI Ratio × 0.3
  Overdue Bonus     = min(Overdue Months × 2, 20)

Final range is clamped between 30% and 85%
```

#### Settlement Outcome Categories

| Settlement %  | Category          | Meaning                                       |
|---------------|-------------------|-----------------------------------------------|
| 70% – 85%     | High Settlement   | Creditor likely to accept large reduction     |
| 50% – 69%     | Moderate          | Reasonable negotiation possible               |
| 30% – 49%     | Low Settlement    | Limited negotiation, need recovery plan       |

The predicted settlement percentage is then packaged with the financial score and passed to the Gemini AI module.

---

### STEP 7 — Gemini AI Generating Financial Advice

**Layer:** Backend (google-generativeai Python SDK)

The most critical step — the platform sends a structured prompt to **Google Gemini API** containing the user's full financial context.

#### 7.1 Prompt Construction

```python
prompt = f"""
You are a professional financial advisor specializing in debt relief.

Analyze the following financial data and provide personalized advice:

- Monthly Income      : ₹{monthly_income}
- Monthly Expenses    : ₹{monthly_expenses}
- Total Debt          : ₹{total_debt}
- Disposable Income   : ₹{disposable_income}
- Debt-to-Income Ratio: {dti_ratio:.1f}%
- Financial Score     : {financial_score}/100
- Overdue Months      : {overdue_months}
- Settlement Estimate : {settlement_percentage:.1f}%

Provide:
1. A brief assessment of the borrower's financial health
2. A step-by-step debt recovery plan
3. Specific negotiation advice for creditors
4. Monthly budgeting recommendations
5. Long-term financial recovery tips

Keep the language simple and actionable for a common borrower.
"""
```

#### 7.2 Gemini API Call

```python
import google.generativeai as genai

genai.configure(api_key=GEMINI_API_KEY)
model = genai.GenerativeModel("gemini-1.5-flash")
response = model.generate_content(prompt)
ai_advice = response.text
```

#### 7.3 What Gemini Returns

- Financial health assessment in plain language
- Prioritized list of debts to pay off first
- Step-by-step monthly recovery plan
- Creditor negotiation scripts
- Emergency fund building tips
- Long-term credit score improvement advice

---

### STEP 8 — Returning Results to FastAPI Response

**Layer:** Backend (FastAPI)

After all calculations and Gemini AI response are ready, FastAPI assembles the final JSON response:

```json
{
  "borrower_id": 1,
  "borrower_name": "John Doe",
  "financial_summary": {
    "monthly_income": 50000,
    "monthly_expenses": 20000,
    "total_debt": 320000,
    "disposable_income": 18000,
    "dti_ratio": 24.0,
    "financial_score": 72
  },
  "settlement": {
    "predicted_percentage": 58.5,
    "category": "Moderate",
    "estimated_savings": 132800
  },
  "ai_advice": {
    "health_status": "Fair — Debt management recommended",
    "recovery_plan": "...(Gemini generated text)...",
    "negotiation_tips": "...(Gemini generated text)...",
    "budget_recommendations": "...(Gemini generated text)..."
  }
}
```

This complete response is sent back to the React frontend via HTTP `200 OK`.

---

### STEP 9 — Frontend Dashboard Renders Results

**Layer:** Frontend (React.js)

React receives the JSON response and renders the **Financial Dashboard** with:

#### 9.1 Dashboard Components

| Component              | Data Displayed                                         |
|------------------------|--------------------------------------------------------|
| Financial Score Card   | Score out of 100 with color-coded status               |
| DTI Ratio Gauge        | Debt-to-income ratio as a visual gauge chart           |
| Income vs Expenses Bar | Monthly income, expenses, EMI comparison bar chart     |
| Loan Summary Table     | All loans with outstanding amounts and status          |
| Settlement Panel       | Predicted settlement % and estimated savings amount    |
| AI Advice Section      | Full Gemini-generated recovery plan in readable format |
| Recovery Timeline      | Estimated months to become debt-free                   |

#### 9.2 React State Update

```javascript
// After receiving API response
const [financialData, setFinancialData] = useState(null);

axios.post("/analyze", formData)
  .then(response => {
    setFinancialData(response.data);  // triggers re-render
  })
  .catch(error => {
    console.error("Analysis failed:", error);
  });
```

The dashboard re-renders with all charts, scores, and AI advice displayed to the user.

---

## 4. API Endpoint Flow

| Method | Endpoint          | Request Body         | Response                        | Purpose                        |
|--------|-------------------|----------------------|---------------------------------|--------------------------------|
| GET    | `/`               | None                 | Welcome message                 | Health check                   |
| POST   | `/borrower`       | BorrowerCreate JSON  | Borrower object + ID            | Register new user              |
| GET    | `/borrowers`      | None                 | List of all borrowers           | Admin view all users           |
| POST   | `/loan`           | LoanCreate JSON      | Loan object + ID                | Add a new loan                 |
| GET    | `/loans`          | None                 | List of all loans               | View all loans                 |
| DELETE | `/loan/{loan_id}` | None                 | Success/Not Found message       | Remove a loan record           |
| POST   | `/analyze`        | borrower_id          | Financial score + AI advice     | Run full AI financial analysis |

---

## 5. Financial Calculation Engine

```
INPUT
  ↓
[Monthly Income, Monthly Expenses, All Loans Data]
  ↓
STEP 1: Calculate Total EMI = Sum of all loan EMI values
  ↓
STEP 2: Disposable Income = Income − Expenses − Total EMI
  ↓
STEP 3: DTI Ratio = (Total EMI / Income) × 100
  ↓
STEP 4: Financial Score = 100 − (DTI × 0.5) − (Max Overdue × 5)
  ↓
STEP 5: Settlement % = Base(60) − DTI×0.3 + min(Overdue×2, 20)
  ↓
OUTPUT
[Financial Score · DTI Ratio · Disposable Income · Settlement %]
  ↓
→ Passed to Gemini AI Prompt
```

---

## 6. Gemini AI Integration Flow

```
Financial Metrics Ready
        ↓
Build Context Prompt (income, debt, score, settlement%)
        ↓
Call google.generativeai SDK
        ↓
Gemini 1.5 Flash Model Processes Prompt
        ↓
Returns Plain-Language Financial Advice
        ↓
FastAPI stores advice in NegotiationHistory table
        ↓
Included in final JSON response to React
```

---

## 7. Database Flow

```
User Registers
    ↓
borrowers table ← [id, name, email, monthly_income, monthly_expenses]
    ↓
User Adds Loans
    ↓
loans table ← [id, borrower_id(FK), loan_name, amount, outstanding,
                emi, interest_rate, overdue_months, status]
    ↓
AI Analysis Runs
    ↓
history table ← [id, loan_id(FK), generated_letter, settlement_percentage]
```

---

## 8. Frontend Dashboard Flow

```
User Logs In
    ↓
React loads Dashboard Component
    ↓
useEffect() → GET /borrowers/{id} → load existing data
    ↓
User fills Financial Form → clicks "Analyze"
    ↓
axios POST /analyze → FastAPI
    ↓
Response received
    ↓
setState() updates:
  ├── financialScore    → Score Card Component
  ├── dtiRatio          → Gauge Chart Component
  ├── loans             → Loan Table Component
  ├── settlementData    → Settlement Panel Component
  └── aiAdvice          → AI Advice Text Component
    ↓
Dashboard fully rendered with all results
```

---

## 9. Complete Data Flow Summary

```
[USER]
  │
  │ 1. Register / Login
  ▼
[React Form]
  │
  │ 2. Submit Financial Data (axios POST)
  ▼
[FastAPI Route Handler]
  │
  │ 3. Pydantic Schema Validation
  ▼
[SQLAlchemy ORM]
  │
  │ 4. Save Borrower + Loans to SQLite
  ▼
[Financial Calculation Engine]
  │
  │ 5. DTI · Score · Disposable Income
  ▼
[Settlement Prediction Module]
  │
  │ 6. Settlement Percentage Estimated
  ▼
[Google Gemini API]
  │
  │ 7. AI Generates Personalized Advice
  ▼
[FastAPI Response Builder]
  │
  │ 8. Assemble JSON Response
  ▼
[React Dashboard]
  │
  │ 9. Render Charts · Score · AI Advice
  ▼
[USER VIEWS RESULTS]
```

---

## 10. Error Handling Flow

| Error Scenario                  | Where It Occurs   | Response                                      |
|---------------------------------|-------------------|-----------------------------------------------|
| Missing required form fields    | React Frontend    | Inline validation message shown               |
| Invalid data types in request   | FastAPI Pydantic  | 422 Unprocessable Entity returned             |
| Borrower not found in DB        | FastAPI Route     | 404 Not Found with message                    |
| Loan not found for delete       | FastAPI Route     | Returns "Loan Not Found" message              |
| Gemini API key invalid/expired  | ai.py             | 500 Internal Server Error with log            |
| Gemini API rate limit exceeded  | ai.py             | Retry after delay or fallback message         |
| SQLite DB connection failure    | database.py       | 500 error with database connection message    |
| Frontend API unreachable        | React axios       | Error toast shown, retry button displayed     |

---

## Workflow Summary Table

| Step | Layer      | Action                                  | Technology Used              |
|------|------------|-----------------------------------------|------------------------------|
| 1    | Frontend   | User Registration                       | React.js, axios              |
| 2    | Frontend   | User Login & Session                    | React.js, localStorage       |
| 3    | Frontend   | Enter Income, Debt, Expenses            | React.js Forms               |
| 4    | API        | Data sent to backend                    | axios POST, FastAPI          |
| 5    | Backend    | Validate & save data                    | Pydantic, SQLAlchemy, SQLite |
| 6    | Backend    | Financial calculations                  | Python math logic            |
| 7    | Backend    | Settlement prediction                   | Python / scikit-learn        |
| 8    | AI Layer   | Gemini generates financial advice       | Google Gemini API            |
| 9    | API        | Assemble & return JSON response         | FastAPI JSON response        |
| 10   | Frontend   | Dashboard renders results & charts      | React.js, Chart.js           |

---

*Document prepared for Internship Project Submission*
*Project: AI Powered Debt Relief and Financial Recovery Platform*
