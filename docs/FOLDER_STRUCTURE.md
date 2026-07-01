# Modular Folder Structure Documentation

## FinRelief AI — Full Stack Project

---

**Document Type:** Project Folder Structure & File Role Documentation
**Project Title:** FinRelief AI — AI Powered Debt Relief and Financial Recovery Platform
**Submission Type:** Internship Project
**Tech Stack:** React.js (Vite) · FastAPI · SQLite · Google Gemini API

---

## Table of Contents

1. [Complete Folder Structure](#1-complete-folder-structure)
2. [Backend File Roles](#2-backend-file-roles)
3. [Frontend File Roles](#3-frontend-file-roles)
4. [CSS File Roles](#4-css-file-roles)
5. [Database Files](#5-database-files)
6. [File Dependency Map](#6-file-dependency-map)
7. [Setup Commands](#7-setup-commands)
8. [File Count Summary](#8-file-count-summary)

---

## 1. Complete Folder Structure

```
FinRelief-AI/
│
├── backend/                            # FastAPI Python Backend
│   │
│   ├── routes/                         # API Route Handlers (Modular)
│   │   ├── __init__.py                 # Makes routes a Python package
│   │   ├── borrower_routes.py          # Borrower registration & retrieval APIs
│   │   ├── loan_routes.py              # Loan add, view, delete APIs
│   │   └── analysis_routes.py          # Financial analysis & AI advice APIs
│   │
│   ├── core/                           # Core Business Logic
│   │   ├── __init__.py                 # Makes core a Python package
│   │   ├── ai_engine.py                # Google Gemini API integration
│   │   ├── prediction.py               # Settlement prediction & scoring logic
│   │   └── calculator.py               # Financial calculation engine (DTI, score)
│   │
│   ├── models/                         # SQLAlchemy Database Models
│   │   ├── __init__.py                 # Makes models a Python package
│   │   ├── borrower.py                 # Borrower table model
│   │   ├── loan.py                     # Loan table model
│   │   └── history.py                  # Negotiation history table model
│   │
│   ├── schemas/                        # Pydantic Validation Schemas
│   │   ├── __init__.py                 # Makes schemas a Python package
│   │   ├── borrower_schema.py          # BorrowerCreate, BorrowerResponse schemas
│   │   ├── loan_schema.py              # LoanCreate, LoanResponse schemas
│   │   └── analysis_schema.py          # AnalysisRequest, AnalysisResponse schemas
│   │
│   ├── database.py                     # SQLite DB connection & session setup
│   ├── main.py                         # FastAPI app entry point & router registry
│   ├── .env                            # Environment variables (API keys, DB URL)
│   ├── .env.example                    # Sample .env template for new developers
│   ├── debt.db                         # SQLite database file (auto-generated)
│   └── requirements.txt                # All Python package dependencies
│
├── frontend/                           # React.js + Vite Frontend
│   │
│   ├── public/                         # Static public assets
│   │   ├── favicon.ico                 # Browser tab icon
│   │   └── logo.png                    # FinRelief AI brand logo
│   │
│   ├── src/                            # Main React source code
│   │   │
│   │   ├── api/                        # Axios API call functions
│   │   │   ├── borrowerApi.js          # Calls to /borrower endpoints
│   │   │   ├── loanApi.js              # Calls to /loan endpoints
│   │   │   └── analysisApi.js          # Calls to /analyze endpoint
│   │   │
│   │   ├── components/                 # Reusable UI components
│   │   │   ├── Navbar.jsx              # Top navigation bar
│   │   │   ├── ScoreCard.jsx           # Financial health score display card
│   │   │   ├── LoanTable.jsx           # Table listing all loans
│   │   │   ├── SettlementPanel.jsx     # Settlement prediction result panel
│   │   │   ├── AIAdviceBox.jsx         # Gemini AI advice display component
│   │   │   ├── IncomeChart.jsx         # Bar chart for income vs expenses
│   │   │   ├── DTIGauge.jsx            # Debt-to-income ratio gauge chart
│   │   │   └── Loader.jsx              # Loading spinner component
│   │   │
│   │   ├── pages/                      # Full page components (routes)
│   │   │   ├── Home.jsx                # Landing / welcome page
│   │   │   ├── Register.jsx            # User registration page
│   │   │   ├── Login.jsx               # User login page
│   │   │   ├── Dashboard.jsx           # Main financial dashboard page
│   │   │   ├── AddLoan.jsx             # Add new loan form page
│   │   │   └── Report.jsx              # Full financial report page
│   │   │
│   │   ├── styles/                     # CSS stylesheets
│   │   │   ├── global.css              # Global base styles and CSS variables
│   │   │   ├── navbar.css              # Navbar component styles
│   │   │   ├── dashboard.css           # Dashboard layout and card styles
│   │   │   ├── forms.css               # Input, label, button form styles
│   │   │   ├── charts.css              # Chart container and legend styles
│   │   │   └── report.css              # Report page print and display styles
│   │   │
│   │   ├── context/                    # React Context API (global state)
│   │   │   └── AuthContext.jsx         # Stores logged-in user session globally
│   │   │
│   │   ├── utils/                      # Utility / helper functions
│   │   │   ├── formatCurrency.js       # Format numbers as ₹ currency strings
│   │   │   └── scoreColor.js           # Return color code based on financial score
│   │   │
│   │   ├── App.jsx                     # Root React component & route definitions
│   │   ├── App.css                     # Root-level app styles
│   │   └── main.jsx                    # Vite entry point, renders App into DOM
│   │
│   ├── index.html                      # Vite HTML shell (root div lives here)
│   ├── vite.config.js                  # Vite bundler configuration
│   ├── package.json                    # npm dependencies and scripts
│   └── .env                            # Frontend env variables (API base URL)
│
├── docs/                               # Project Documentation
│   ├── ERD.md                          # Entity Relationship Diagram
│   ├── WORKFLOW.md                     # Project workflow documentation
│   ├── PREREQUISITES.md                # Hardware & software requirements
│   └── FOLDER_STRUCTURE.md             # This document
│
├── .gitignore                          # Files excluded from Git version control
└── README.md                           # Project overview and quick start guide
```

---

## 2. Backend File Roles

---

### `main.py` — FastAPI Application Entry Point

**Location:** `backend/main.py`
**Role:** The heart of the backend. This is the first file executed when the server starts.

**Responsibilities:**
- Creates the FastAPI application instance with title and metadata
- Registers all route modules (borrower, loan, analysis) using `include_router()`
- Calls `Base.metadata.create_all()` to auto-create SQLite tables on startup
- Configures CORS middleware so the React frontend can communicate with the API
- Defines the root `/` health check endpoint

```python
app = FastAPI(title="FinRelief AI")

app.add_middleware(CORSMiddleware, allow_origins=["http://localhost:5173"])

app.include_router(borrower_router, prefix="/borrower")
app.include_router(loan_router,     prefix="/loan")
app.include_router(analysis_router, prefix="/analyze")
```

---

### `database.py` — Database Connection & Session Manager

**Location:** `backend/database.py`
**Role:** Sets up the SQLite database engine and manages per-request database sessions.

**Responsibilities:**
- Creates the SQLAlchemy engine pointing to `debt.db`
- Configures `SessionLocal` for creating database sessions
- Defines `Base` — the declarative parent class all ORM models inherit from
- Provides the `get_db()` dependency function injected into every route needing DB access

```python
engine       = create_engine("sqlite:///./debt.db", connect_args={"check_same_thread": False})
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)
Base         = declarative_base()

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()
```

---

### `ai_engine.py` — Google Gemini API Integration

**Location:** `backend/core/ai_engine.py`
**Role:** Handles all communication with the Google Gemini generative AI API.

**Responsibilities:**
- Loads the Gemini API key securely from the `.env` file
- Configures the `google-generativeai` Python SDK
- Builds a detailed financial context prompt using the user's computed data
- Calls the `gemini-1.5-flash` model and retrieves the generated advice text
- Returns the AI-generated financial recovery advice to the analysis route

```python
genai.configure(api_key=os.getenv("GEMINI_API_KEY"))
model = genai.GenerativeModel("gemini-1.5-flash")

def generate_advice(income, debt, expenses, score, settlement_pct):
    prompt = f"""
    You are a financial advisor. Analyze:
    Income: {income}, Debt: {debt}, Score: {score}/100
    Settlement Estimate: {settlement_pct}%
    Provide a step-by-step debt recovery plan.
    """
    response = model.generate_content(prompt)
    return response.text
```

---

### `prediction.py` — Settlement Prediction & Financial Scoring

**Location:** `backend/core/prediction.py`
**Role:** Contains all financial prediction algorithms and health scoring logic.

**Responsibilities:**
- Calculates the **Financial Health Score** (0–100) using DTI ratio and overdue months
- Predicts the **Settlement Percentage** the borrower can negotiate with creditors
- Categorizes the score into health bands: Excellent / Good / Fair / Critical
- Returns a structured prediction dictionary to the analysis route

```python
def calculate_score(dti_ratio, overdue_months):
    score = 100 - (dti_ratio * 0.5) - (overdue_months * 5)
    return round(max(0, min(100, score)), 2)

def predict_settlement(dti_ratio, overdue_months):
    settlement = 60 - (dti_ratio * 0.3) + min(overdue_months * 2, 20)
    return round(max(30, min(85, settlement)), 2)

def get_health_label(score):
    if score >= 80: return "Excellent"
    if score >= 60: return "Good"
    if score >= 40: return "Fair"
    return "Critical"
```

---

### `calculator.py` — Financial Calculation Engine

**Location:** `backend/core/calculator.py`
**Role:** Performs all core financial arithmetic on the user's income and loan data.

**Responsibilities:**
- Calculates **Disposable Income** — what remains after expenses and EMIs
- Computes **Debt-to-Income (DTI) Ratio** as a percentage
- Sums total outstanding debt and total monthly EMI burden across all loans
- Feeds all computed values into `prediction.py` and `ai_engine.py`

```python
def calculate_dti(total_emi, monthly_income):
    return round((total_emi / monthly_income) * 100, 2)

def calculate_disposable_income(income, expenses, total_emi):
    return round(income - expenses - total_emi, 2)

def sum_outstanding(loans):
    return sum(loan.outstanding_amount for loan in loans)
```

---

### `models/borrower.py` — Borrower Database Model

**Location:** `backend/models/borrower.py`
**Role:** Defines the `Borrower` SQLAlchemy ORM class that maps to the `borrowers` table.

**Columns:** `id (PK)`, `name`, `email`, `monthly_income`, `monthly_expenses`
**Relationship:** One Borrower → Many Loans

---

### `models/loan.py` — Loan Database Model

**Location:** `backend/models/loan.py`
**Role:** Defines the `Loan` ORM class that maps to the `loans` table.

**Columns:** `id (PK)`, `borrower_id (FK)`, `loan_name`, `loan_amount`, `outstanding_amount`, `emi`, `interest_rate`, `overdue_months`, `status`
**Relationship:** Many Loans → One Borrower · One Loan → Many History records

---

### `models/history.py` — Negotiation History Model

**Location:** `backend/models/history.py`
**Role:** Stores the result of every AI analysis run for permanent record keeping.

**Columns:** `id (PK)`, `loan_id (FK)`, `generated_letter`, `settlement_percentage`
**Purpose:** Keeps a full history of all Gemini-generated advice for audit and comparison

---

### `schemas/borrower_schema.py` — Borrower Pydantic Schemas

**Location:** `backend/schemas/borrower_schema.py`
**Role:** Defines the exact data shape FastAPI expects on input and returns on output for borrower endpoints.

**Classes:**
- `BorrowerCreate` — validates the incoming `POST /borrower` request body
- `BorrowerResponse` — shapes the JSON object returned to the React frontend

---

### `schemas/loan_schema.py` — Loan Pydantic Schemas

**Location:** `backend/schemas/loan_schema.py`
**Role:** Validates all loan-related request and response data. Ensures data types and required fields are correct before any DB operation.

---

### `schemas/analysis_schema.py` — Analysis Pydantic Schemas

**Location:** `backend/schemas/analysis_schema.py`
**Role:** Defines the `AnalysisRequest` (borrower_id input) and `AnalysisResponse` (score, settlement, AI advice output) schemas for the `/analyze` endpoint.

---

### `requirements.txt` — Python Dependencies List

**Location:** `backend/requirements.txt`
**Role:** Lists every Python package the backend needs. Used to install all dependencies in one command.

**Key packages:** `fastapi`, `uvicorn`, `sqlalchemy`, `google-generativeai`, `pydantic`, `python-dotenv`, `scikit-learn`, `numpy`, `python-multipart`

---

### `.env` — Environment Variables File

**Location:** `backend/.env`
**Role:** Stores all sensitive configuration values that must never be hardcoded in source files or pushed to GitHub.

```env
GEMINI_API_KEY=your_google_gemini_api_key_here
DATABASE_URL=sqlite:///./debt.db
```

---

## 3. Frontend File Roles

---

### `main.jsx` — Vite Application Entry Point

**Location:** `frontend/src/main.jsx`
**Role:** The very first JavaScript file Vite loads. Mounts the entire React application into the HTML DOM's `#root` div.

```jsx
import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './styles/global.css'

ReactDOM.createRoot(document.getElementById('root')).render(<App />)
```

---

### `App.jsx` — Root Component & Route Definitions

**Location:** `frontend/src/App.jsx`
**Role:** Top-level React component. Defines all page-level URL routes and wraps the entire app in the global `AuthContext` provider.

**Responsibilities:**
- Imports `BrowserRouter` and `Routes` from `react-router-dom`
- Maps each URL path to its corresponding page component
- Wraps all routes inside `AuthProvider` for session state access

```jsx
<AuthProvider>
  <BrowserRouter>
    <Navbar />
    <Routes>
      <Route path="/"          element={<Home />} />
      <Route path="/register"  element={<Register />} />
      <Route path="/login"     element={<Login />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/add-loan"  element={<AddLoan />} />
      <Route path="/report"    element={<Report />} />
    </Routes>
  </BrowserRouter>
</AuthProvider>
```

---

### `pages/Home.jsx` — Landing Page

**Location:** `frontend/src/pages/Home.jsx`
**Role:** The first page a visitor sees. Displays the platform name, a brief description, and call-to-action buttons for Register and Login.

---

### `pages/Register.jsx` — User Registration Page

**Location:** `frontend/src/pages/Register.jsx`
**Role:** Collects new user details (name, email, income, expenses) and calls `borrowerApi.js` to POST to `/borrower`.

---

### `pages/Login.jsx` — User Login Page

**Location:** `frontend/src/pages/Login.jsx`
**Role:** Authenticates a returning user by email. Saves `borrower_id` and `name` into `AuthContext` on success and redirects to Dashboard.

---

### `pages/Dashboard.jsx` — Main Financial Dashboard

**Location:** `frontend/src/pages/Dashboard.jsx`
**Role:** The most important page in the entire application. Displays all financial analysis results after the user submits their data.

**Imports and renders:** ScoreCard, LoanTable, SettlementPanel, AIAdviceBox, IncomeChart, DTIGauge components all in one unified layout.

---

### `pages/AddLoan.jsx` — Add Loan Form Page

**Location:** `frontend/src/pages/AddLoan.jsx`
**Role:** Form page where the user enters individual loan details. Calls `loanApi.js` to POST loan data to `/loan`.

---

### `pages/Report.jsx` — Financial Report Page

**Location:** `frontend/src/pages/Report.jsx`
**Role:** Displays a full printable financial report including all scores, charts, loan details, and the complete AI-generated recovery plan.

---

### `components/ScoreCard.jsx` — Financial Health Score Card

**Location:** `frontend/src/components/ScoreCard.jsx`
**Role:** Displays the calculated financial health score (0–100) with a color-coded status badge. Green = Excellent, Yellow = Fair, Red = Critical.

---

### `components/AIAdviceBox.jsx` — Gemini AI Advice Display

**Location:** `frontend/src/components/AIAdviceBox.jsx`
**Role:** Renders the full Gemini-generated financial recovery advice in a clean, readable card with sections for health status, recovery plan, and budgeting tips.

---

### `components/SettlementPanel.jsx` — Settlement Prediction Panel

**Location:** `frontend/src/components/SettlementPanel.jsx`
**Role:** Shows the predicted settlement percentage, estimated savings amount, and the negotiation category (High / Moderate / Low).

---

### `components/IncomeChart.jsx` — Income vs Expenses Bar Chart

**Location:** `frontend/src/components/IncomeChart.jsx`
**Role:** Renders a Chart.js bar chart comparing monthly income, expenses, total EMI, and disposable income side by side.

---

### `components/DTIGauge.jsx` — Debt-to-Income Ratio Gauge

**Location:** `frontend/src/components/DTIGauge.jsx`
**Role:** Displays the DTI ratio as a visual gauge or doughnut chart with color-coded zones (safe / moderate / critical).

---

### `components/LoanTable.jsx` — Loan Summary Table

**Location:** `frontend/src/components/LoanTable.jsx`
**Role:** Renders all the user's loans in a tabular format with columns for loan name, amount, outstanding balance, EMI, status, and overdue months.

---

### `components/Navbar.jsx` — Navigation Bar

**Location:** `frontend/src/components/Navbar.jsx`
**Role:** Persistent top navigation bar shown on all pages. Displays the FinRelief AI logo, navigation links, and a logout button when the user is logged in.

---

### `components/Loader.jsx` — Loading Spinner

**Location:** `frontend/src/components/Loader.jsx`
**Role:** Displayed while waiting for the FastAPI backend to return the analysis response. Prevents the user from seeing a blank or broken UI during API calls.

---

### `api/analysisApi.js` — Analysis API Calls

**Location:** `frontend/src/api/analysisApi.js`
**Role:** Contains the axios POST function that sends `borrower_id` to `/analyze` and returns the complete financial analysis JSON response.

```javascript
const BASE_URL = import.meta.env.VITE_API_URL;

export const runAnalysis = (borrower_id) =>
  axios.post(`${BASE_URL}/analyze`, { borrower_id });
```

---

### `api/borrowerApi.js` — Borrower API Calls

**Location:** `frontend/src/api/borrowerApi.js`
**Role:** Contains axios functions for registering a new borrower (`POST /borrower`) and fetching borrower details (`GET /borrowers`).

---

### `api/loanApi.js` — Loan API Calls

**Location:** `frontend/src/api/loanApi.js`
**Role:** Contains axios functions to add a new loan (`POST /loan`), fetch all loans (`GET /loans`), and delete a loan (`DELETE /loan/{id}`).

---

### `context/AuthContext.jsx` — Global Authentication State

**Location:** `frontend/src/context/AuthContext.jsx`
**Role:** React Context provider that stores the logged-in user's `borrower_id` and `name` globally across all components. Eliminates prop drilling across pages.

---

### `utils/formatCurrency.js` — Currency Formatter

**Location:** `frontend/src/utils/formatCurrency.js`
**Role:** Utility function that formats raw numbers into readable Indian Rupee currency strings (e.g., `320000` → `₹3,20,000`).

---

### `utils/scoreColor.js` — Score Color Mapper

**Location:** `frontend/src/utils/scoreColor.js`
**Role:** Returns a CSS color value based on the financial score range. Used by ScoreCard and DTIGauge to apply dynamic color coding.

---

### `vite.config.js` — Vite Bundler Configuration

**Location:** `frontend/vite.config.js`
**Role:** Configures the Vite development server, build output, and React plugin. Also sets the proxy to forward `/api` requests to `localhost:8000` during development.

---

### `index.html` — HTML Shell

**Location:** `frontend/index.html`
**Role:** The single HTML file Vite uses as the app shell. Contains the `<div id="root">` where React mounts, and links to the Vite entry script.

---

## 4. CSS File Roles

| File           | Location        | Role                                                            |
|----------------|-----------------|-----------------------------------------------------------------|
| `global.css`   | `src/styles/`   | CSS variables (colors, fonts), body reset, base typography      |
| `App.css`      | `src/`          | Root layout wrapper margins and page container styles           |
| `navbar.css`   | `src/styles/`   | Navbar height, logo sizing, link hover and active states        |
| `dashboard.css`| `src/styles/`   | Dashboard grid layout, card shadows, score badge color classes  |
| `forms.css`    | `src/styles/`   | Input fields, labels, submit buttons, validation error styles   |
| `charts.css`   | `src/styles/`   | Chart container sizing, canvas responsiveness, legend styles    |
| `report.css`   | `src/styles/`   | Print-friendly layout and typography for exporting PDF reports  |

---

## 5. Database Files

| File          | Location      | Role                                                             |
|---------------|---------------|------------------------------------------------------------------|
| `database.py` | `backend/`    | Creates DB engine, session factory, and Base declarative class   |
| `debt.db`     | `backend/`    | SQLite binary database file — auto-generated on first server run |
| `borrower.py` | `models/`     | ORM class defining the `borrowers` table structure               |
| `loan.py`     | `models/`     | ORM class defining the `loans` table structure                   |
| `history.py`  | `models/`     | ORM class defining the `history` table for AI analysis records   |

---

## 6. File Dependency Map

```
main.py
  ├── database.py              → DB engine & session
  ├── models/*                 → auto-creates all tables on startup
  ├── routes/borrower_routes.py
  │     ├── schemas/borrower_schema.py
  │     └── models/borrower.py
  ├── routes/loan_routes.py
  │     ├── schemas/loan_schema.py
  │     └── models/loan.py
  └── routes/analysis_routes.py
        ├── core/calculator.py
        ├── core/prediction.py
        └── core/ai_engine.py
              └── .env  ← GEMINI_API_KEY

App.jsx
  ├── context/AuthContext.jsx
  ├── pages/Home.jsx
  ├── pages/Register.jsx       → api/borrowerApi.js → POST /borrower
  ├── pages/Login.jsx          → api/borrowerApi.js → GET /borrowers
  ├── pages/AddLoan.jsx        → api/loanApi.js     → POST /loan
  ├── pages/Dashboard.jsx
  │     ├── components/ScoreCard.jsx
  │     ├── components/LoanTable.jsx
  │     ├── components/SettlementPanel.jsx
  │     ├── components/AIAdviceBox.jsx
  │     ├── components/IncomeChart.jsx
  │     ├── components/DTIGauge.jsx
  │     └── api/analysisApi.js → POST /analyze
  └── pages/Report.jsx
```

---

## 7. Setup Commands

### Backend Setup

```bash
cd FinRelief-AI/backend
python -m venv venv
venv\Scripts\activate
pip install -r requirements.txt
uvicorn main:app --reload
```

| URL                             | Purpose                        |
|---------------------------------|--------------------------------|
| `http://localhost:8000`         | Backend API root               |
| `http://localhost:8000/docs`    | Swagger interactive API docs   |
| `http://localhost:8000/redoc`   | ReDoc API documentation        |

### Frontend Setup

```bash
cd FinRelief-AI/frontend
npm install
npm run dev
```

Frontend runs at: `http://localhost:5173`

### Environment Variables

```bash
# backend/.env
GEMINI_API_KEY=your_gemini_api_key_here
DATABASE_URL=sqlite:///./debt.db

# frontend/.env
VITE_API_URL=http://localhost:8000
```

---

## 8. File Count Summary

| Layer      | Folder           | File Count |
|------------|------------------|------------|
| Backend    | routes/          | 4          |
| Backend    | core/            | 4          |
| Backend    | models/          | 4          |
| Backend    | schemas/         | 4          |
| Backend    | root files       | 5          |
| Frontend   | pages/           | 6          |
| Frontend   | components/      | 8          |
| Frontend   | api/             | 3          |
| Frontend   | styles/          | 6          |
| Frontend   | context + utils  | 3          |
| Frontend   | root files       | 5          |
| Docs       | docs/            | 4          |
| **Total**  |                  | **56**     |

---

*Document prepared for Internship Project Submission*
*Project: FinRelief AI — AI Powered Debt Relief and Financial Recovery Platform*
