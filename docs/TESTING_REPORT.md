# Testing Report

## FinRelief AI — Full Stack AI Project
## Internship Testing Checklist & Report

---

**Document Type :** Testing Checklist & QA Report
**Project Name  :** FinRelief AI — AI Powered Debt Relief and Financial Recovery Platform
**Tech Stack    :** React.js (Vite) · FastAPI · SQLite · Google Gemini API
**Test Type     :** Manual Testing
**Prepared For  :** Internship Project Submission

---

## Table of Contents

1. [Test Environment Setup](#1-test-environment-setup)
2. [Module 1 — Frontend Loading](#2-module-1--frontend-loading)
3. [Module 2 — Backend API Endpoints](#3-module-2--backend-api-endpoints)
4. [Module 3 — Database Storage](#4-module-3--database-storage)
5. [Module 4 — Login Authentication](#5-module-4--login-authentication)
6. [Module 5 — Gemini AI Response](#6-module-5--gemini-ai-response)
7. [Module 6 — Error Handling](#7-module-6--error-handling)
8. [Module 7 — Financial Calculation Accuracy](#8-module-7--financial-calculation-accuracy)
9. [Test Summary Table](#9-test-summary-table)
10. [Calculation Verification Sheet](#10-calculation-verification-sheet)

---

## 1. Test Environment Setup

| Property          | Details                                      |
|-------------------|----------------------------------------------|
| Operating System  | Windows 10 / Windows 11                      |
| Browser           | Google Chrome (Latest)                       |
| Backend URL       | http://127.0.0.1:8000                        |
| Frontend URL      | http://localhost:5173                        |
| API Docs URL      | http://127.0.0.1:8000/docs                   |
| Database          | SQLite — debt.db                             |
| Python Version    | 3.10+                                        |
| Node.js Version   | 18+                                          |

### How to Start Servers Before Testing

```bash
# Terminal 1 — Backend
cd backend
venv\Scripts\activate
uvicorn main:app --reload

# Terminal 2 — Frontend
cd frontend
npm run dev
```

---

## 2. Module 1 — Frontend Loading

**Objective:** Verify that all React pages load correctly in the browser.

| TC# | Test Case                        | Steps                                      | Expected Result                        | Status |
|-----|----------------------------------|--------------------------------------------|----------------------------------------|--------|
| F01 | Home page redirects to Login     | Open http://localhost:5173                 | Redirects to /login page               | ☐ Pass / ☐ Fail |
| F02 | Login page loads correctly       | Go to /login                               | Login form visible with email/password | ☐ Pass / ☐ Fail |
| F03 | Register page loads correctly    | Click "Register here" link                 | Registration form visible              | ☐ Pass / ☐ Fail |
| F04 | All form fields visible          | Open Register page                         | Name, email, password, income, expenses fields shown | ☐ Pass / ☐ Fail |
| F05 | Navigation links work            | Click Login/Register links                 | Page changes without full reload       | ☐ Pass / ☐ Fail |
| F06 | Dark theme applied               | Load any page                              | Dark background, light text visible    | ☐ Pass / ☐ Fail |
| F07 | Page is responsive               | Resize browser to mobile width             | Layout adjusts properly                | ☐ Pass / ☐ Fail |
| F08 | Dashboard redirects if not logged in | Go to /dashboard without login        | Redirects to /login                    | ☐ Pass / ☐ Fail |

**Notes:**
```
_____________________________________________________________
_____________________________________________________________
```

---

## 3. Module 2 — Backend API Endpoints

**Objective:** Verify all FastAPI endpoints return correct responses.
**Tool:** Swagger UI at http://127.0.0.1:8000/docs

### TC-B01 — GET / (Health Check)

| Property      | Details                                          |
|---------------|--------------------------------------------------|
| Method        | GET                                              |
| URL           | http://127.0.0.1:8000/                          |
| Expected Body | `{"message": "FinRelief AI Backend is running"}` |
| Status Code   | 200 OK                                           |
| Test Result   | ☐ Pass / ☐ Fail                                  |
| Actual Output | _______________________________________________  |

---

### TC-B02 — POST /register

| Property      | Details                                    |
|---------------|--------------------------------------------|
| Method        | POST                                       |
| URL           | http://127.0.0.1:8000/register             |
| Request Body  | `{"username":"Test","email":"test@test.com","password":"test1234","monthly_income":50000,"monthly_expenses":20000}` |
| Expected      | `{"message":"Account created successfully","user_id":1}` |
| Status Code   | 200 OK                                     |
| Test Result   | ☐ Pass / ☐ Fail                            |
| Actual Output | _________________________________________  |

---

### TC-B03 — POST /login

| Property      | Details                                    |
|---------------|--------------------------------------------|
| Method        | POST                                       |
| URL           | http://127.0.0.1:8000/login                |
| Request Body  | `{"email":"test@test.com","password":"test1234"}` |
| Expected      | `{"message":"Login successful","user_id":1}` |
| Status Code   | 200 OK                                     |
| Test Result   | ☐ Pass / ☐ Fail                            |
| Actual Output | _________________________________________  |

---

### TC-B04 — POST /analyze

| Property      | Details                                    |
|---------------|--------------------------------------------|
| Method        | POST                                       |
| URL           | http://127.0.0.1:8000/analyze              |
| Request Body  | `{"income":50000,"debt":200000,"expenses":20000,"emi":12000,"overdue_months":3}` |
| Expected      | Returns financial_score, debt_ratio, health, settlement_probability, suggestion |
| Status Code   | 200 OK                                     |
| Test Result   | ☐ Pass / ☐ Fail                            |
| Actual Output | _________________________________________  |

---

## 4. Module 3 — Database Storage

**Objective:** Verify that user data is correctly saved in SQLite database.

| TC# | Test Case                          | Steps                                              | Expected Result                              | Status |
|-----|------------------------------------|----------------------------------------------------|----------------------------------------------|--------|
| D01 | Users table created on startup     | Start backend server                               | debt.db file created in backend folder       | ☐ Pass / ☐ Fail |
| D02 | User saved after registration      | Register via form or /docs                         | Row appears in users table with hashed password | ☐ Pass / ☐ Fail |
| D03 | Password is hashed in database     | Check debt.db after registration                   | Password column shows bcrypt hash, not plain text | ☐ Pass / ☐ Fail |
| D04 | Duplicate email rejected           | Register same email twice                          | Returns 400 "Email already registered"       | ☐ Pass / ☐ Fail |
| D05 | financial_data table stores data   | Submit analyze request                             | Income, debt, expenses saved in DB           | ☐ Pass / ☐ Fail |
| D06 | ai_analysis table stores results   | Submit analyze request                             | Score, settlement, AI advice saved in DB     | ☐ Pass / ☐ Fail |

### How to Check Database

```bash
# Open SQLite database
cd backend
python -c "
import sqlite3
conn = sqlite3.connect('debt.db')
cursor = conn.cursor()
cursor.execute('SELECT id, username, email FROM users')
print('USERS:', cursor.fetchall())
conn.close()
"
```

**Notes:**
```
_____________________________________________________________
_____________________________________________________________
```

---

## 5. Module 4 — Login Authentication

**Objective:** Verify login works correctly and rejects invalid credentials.

| TC# | Test Case                       | Input                                  | Expected Result                        | Status |
|-----|---------------------------------|----------------------------------------|----------------------------------------|--------|
| A01 | Valid login                     | Correct email + correct password       | Login successful, redirects to dashboard | ☐ Pass / ☐ Fail |
| A02 | Wrong password                  | Correct email + wrong password         | 401 "Incorrect password"               | ☐ Pass / ☐ Fail |
| A03 | Unregistered email              | Email not in database                  | 404 "User not found"                   | ☐ Pass / ☐ Fail |
| A04 | Empty email field               | Submit with blank email                | Form validation error shown            | ☐ Pass / ☐ Fail |
| A05 | Empty password field            | Submit with blank password             | Form validation error shown            | ☐ Pass / ☐ Fail |
| A06 | Session saved after login       | Login successfully                     | user_id and username in localStorage   | ☐ Pass / ☐ Fail |
| A07 | Logout clears session           | Click Logout button                    | localStorage cleared, redirected to /login | ☐ Pass / ☐ Fail |
| A08 | Protected route redirect        | Access /dashboard without login        | Automatically redirected to /login     | ☐ Pass / ☐ Fail |

**Notes:**
```
_____________________________________________________________
_____________________________________________________________
```

---

## 6. Module 5 — Gemini AI Response

**Objective:** Verify Gemini API is called and returns financial advice.

| TC# | Test Case                        | Steps                                              | Expected Result                           | Status |
|-----|----------------------------------|----------------------------------------------------|-------------------------------------------|--------|
| G01 | API key loaded from .env         | Start backend                                      | No API key error in terminal              | ☐ Pass / ☐ Fail |
| G02 | Gemini returns advice            | Submit POST /analyze with valid data               | suggestion field contains AI text         | ☐ Pass / ☐ Fail |
| G03 | Advice is not empty              | Check analyze response                             | suggestion is a non-empty string          | ☐ Pass / ☐ Fail |
| G04 | Advice displayed on dashboard    | Run analyze from frontend                          | AI advice box visible with text           | ☐ Pass / ☐ Fail |
| G05 | Invalid API key handled          | Set wrong key in .env                              | Returns fallback message, no crash        | ☐ Pass / ☐ Fail |
| G06 | New google.genai package used    | Check ai.py imports                                | `from google import genai` — no warnings  | ☐ Pass / ☐ Fail |

**Sample Gemini Advice Test:**

```
Input:
  income   = Rs 50,000
  debt     = Rs 2,00,000
  expenses = Rs 20,000

Expected: Gemini returns 2-5 sentences of
financial recovery and debt negotiation advice.

Actual Output:
______________________________________________
______________________________________________
______________________________________________
```

**Notes:**
```
_____________________________________________________________
_____________________________________________________________
```

---

## 7. Module 6 — Error Handling

**Objective:** Verify the application handles all errors gracefully without crashing.

| TC# | Test Case                         | Steps                                       | Expected Result                          | Status |
|-----|-----------------------------------|---------------------------------------------|------------------------------------------|--------|
| E01 | Backend not running               | Stop uvicorn, try to register               | "Failed to fetch" or connection error shown | ☐ Pass / ☐ Fail |
| E02 | Missing required fields           | Submit form with empty fields               | Browser shows required field validation  | ☐ Pass / ☐ Fail |
| E03 | Invalid income (text instead of number) | Enter "abc" in income field          | Form rejects non-numeric input           | ☐ Pass / ☐ Fail |
| E04 | Zero income in analyze            | Submit income = 0                           | Backend handles division gracefully      | ☐ Pass / ☐ Fail |
| E05 | Negative values in form           | Enter -5000 in debt field                   | Form rejects negative values (min=0)     | ☐ Pass / ☐ Fail |
| E06 | Duplicate email registration      | Register same email twice                   | Error "Email already registered" shown   | ☐ Pass / ☐ Fail |
| E07 | Invalid Gemini key                | Wrong API key in .env                       | Fallback message shown, no 500 crash     | ☐ Pass / ☐ Fail |
| E08 | 422 Validation error              | Send wrong data types to API                | FastAPI returns 422 with field details   | ☐ Pass / ☐ Fail |

**Notes:**
```
_____________________________________________________________
_____________________________________________________________
```

---

## 8. Module 7 — Financial Calculation Accuracy

**Objective:** Manually verify the prediction formulas produce correct results.

### Formula Reference

```
Debt Ratio (%)    = (Debt / Income) × 100
Expense Ratio (%) = (Expenses / Income) × 100
Disposable Income = Income − Expenses
Financial Score   = 100 − (Debt Ratio × 0.4) − (Expense Ratio × 0.3)
                    Clamped between 0 and 100
```

---

### Test Case C01 — Standard Input

| Field            | Value       |
|------------------|-------------|
| Income           | Rs 50,000   |
| Debt             | Rs 2,00,000 |
| Expenses         | Rs 20,000   |

| Calculation          | Formula                              | Expected    | Actual | Match |
|----------------------|--------------------------------------|-------------|--------|-------|
| Debt Ratio           | (200000 / 50000) × 100               | 400.0 %     | ___    | ☐     |
| Expense Ratio        | (20000 / 50000) × 100                | 40.0 %      | ___    | ☐     |
| Disposable Income    | 50000 − 20000                        | Rs 30,000   | ___    | ☐     |
| Financial Score      | 100 − (400×0.4) − (40×0.3)           | 0.0 (Critical) | ___ | ☐     |
| Health Status        | Score < 40                           | Critical    | ___    | ☐     |
| Settlement Probability| Debt>300% AND Expense>70%? No → check next | Medium/Low | ___ | ☐ |

---

### Test Case C02 — High Debt Crisis

| Field            | Value       |
|------------------|-------------|
| Income           | Rs 30,000   |
| Debt             | Rs 5,00,000 |
| Expenses         | Rs 25,000   |

| Calculation          | Formula                              | Expected    | Actual | Match |
|----------------------|--------------------------------------|-------------|--------|-------|
| Debt Ratio           | (500000 / 30000) × 100               | 1666.67 %   | ___    | ☐     |
| Expense Ratio        | (25000 / 30000) × 100                | 83.33 %     | ___    | ☐     |
| Disposable Income    | 30000 − 25000                        | Rs 5,000    | ___    | ☐     |
| Financial Score      | 100 − (1666.67×0.4) − (83.33×0.3) = clamped | 0.0 (Critical) | ___ | ☐ |
| Settlement Probability| Debt>300% AND Expense>70%          | High Probability | ___ | ☐ |
| Settlement %         | Condition 1 triggered                | 70.0 %      | ___    | ☐     |

---

### Test Case C03 — Healthy Finances

| Field            | Value       |
|------------------|-------------|
| Income           | Rs 80,000   |
| Debt             | Rs 40,000   |
| Expenses         | Rs 25,000   |

| Calculation          | Formula                              | Expected    | Actual | Match |
|----------------------|--------------------------------------|-------------|--------|-------|
| Debt Ratio           | (40000 / 80000) × 100                | 50.0 %      | ___    | ☐     |
| Expense Ratio        | (25000 / 80000) × 100                | 31.25 %     | ___    | ☐     |
| Disposable Income    | 80000 − 25000                        | Rs 55,000   | ___    | ☐     |
| Financial Score      | 100 − (50×0.4) − (31.25×0.3)        | 70.63 (Good) | ___   | ☐     |
| Health Status        | Score 60-79                          | Good        | ___    | ☐     |
| Settlement Probability| Low debt and expenses               | Low Probability | ___ | ☐  |

---

### How to Verify Calculations in Terminal

```bash
cd backend
venv\Scripts\activate
python prediction.py
```

Compare terminal output with Expected columns above.

---

## 9. Test Summary Table

| Module                        | Total Tests | Pass | Fail | Not Tested |
|-------------------------------|-------------|------|------|------------|
| M1 — Frontend Loading         | 8           |      |      |            |
| M2 — Backend API Endpoints    | 4           |      |      |            |
| M3 — Database Storage         | 6           |      |      |            |
| M4 — Login Authentication     | 8           |      |      |            |
| M5 — Gemini AI Response       | 6           |      |      |            |
| M6 — Error Handling           | 8           |      |      |            |
| M7 — Financial Calculations   | 18          |      |      |            |
| **TOTAL**                     | **58**      |      |      |            |

---

### Overall Test Result

```
Total Tests   : 58
Tests Passed  : ___
Tests Failed  : ___
Pass Rate     : ___%
```

**Overall Status:** ☐ Pass &nbsp;&nbsp; ☐ Fail &nbsp;&nbsp; ☐ Partial

---

## 10. Calculation Verification Sheet

Quick reference for manual calculation checks:

```
GIVEN:
  Income   = I
  Debt     = D
  Expenses = E

FORMULAS:
  Debt Ratio        = (D / I) × 100
  Expense Ratio     = (E / I) × 100
  Disposable Income = I − E
  Score             = 100 − (Debt Ratio × 0.4) − (Expense Ratio × 0.3)
  Score Range       = 0 to 100 (clamped)

HEALTH STATUS:
  Score ≥ 80   → Excellent
  Score ≥ 60   → Good
  Score ≥ 40   → Fair
  Score < 40   → Critical

SETTLEMENT PROBABILITY:
  Debt > 300% AND Expense > 70% → High  (70%)
  Debt > 500%                   → High  (75%)
  Debt > 150% AND Expense > 50% → Medium (50%)
  Disposable < 0                → Medium (45%)
  Otherwise                     → Low    (25%)
```

---

## Tester Information

| Field             | Details                    |
|-------------------|----------------------------|
| Tester Name       | _________________________  |
| Project Name      | FinRelief AI               |
| Test Date         | _________________________  |
| Backend Version   | FastAPI 0.138.2            |
| Frontend Version  | React 18 + Vite 5          |
| Database          | SQLite (debt.db)           |
| AI Model          | Google Gemini 2.0 Flash    |
| Test Environment  | Local Development          |
| Signature         | _________________________  |

---

*Testing Report prepared for Internship Project Submission*
*Project: FinRelief AI — AI Powered Debt Relief and Financial Recovery Platform*
