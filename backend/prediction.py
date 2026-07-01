# prediction.py
# ─────────────────────────────────────────────────────────────
# Financial Calculation + Debt Settlement Prediction Module
# Project: FinRelief AI
# ─────────────────────────────────────────────────────────────
#
# INPUTS  : income, debt, expenses
# OUTPUTS :
#   1. debt_ratio            → % of income owed as debt
#   2. expense_ratio         → % of income spent on expenses
#   3. disposable_income     → money left after expenses
#   4. financial_score       → overall health score (0-100)
#   5. health_status         → Excellent / Good / Fair / Critical
#   6. settlement_probability→ High / Medium / Low
#   7. settlement_percentage → estimated % of debt waived
#   8. settlement_message    → plain language explanation
#
# ─────────────────────────────────────────────────────────────


# ════════════════════════════════════════════════════════════
# FUNCTION 1 — Calculate Debt Ratio
# ════════════════════════════════════════════════════════════
#
# FORMULA:
#   Debt Ratio (%) = (Total Debt / Monthly Income) x 100
#
# WHAT IT MEANS:
#   How many months of income would it take to clear all debt?
#
# EXAMPLE:
#   Income = Rs 50,000 | Debt = Rs 2,00,000
#   Ratio  = (200000 / 50000) x 100 = 400%
#   Meaning: Debt is 4x the monthly income
#
# RANGE GUIDE:
#   0% - 100%   → Low debt    — very manageable
#   100% - 300% → Medium debt — needs careful planning
#   300%+       → High debt   — urgent action needed
#
# ════════════════════════════════════════════════════════════

def calculate_debt_ratio(income: float, debt: float) -> float:
    if income <= 0:
        return 0.0
    ratio = (debt / income) * 100
    return round(ratio, 2)


# ════════════════════════════════════════════════════════════
# FUNCTION 2 — Calculate Expense Ratio
# ════════════════════════════════════════════════════════════
#
# FORMULA:
#   Expense Ratio (%) = (Monthly Expenses / Monthly Income) x 100
#
# WHAT IT MEANS:
#   What percentage of income is used up by expenses?
#
# EXAMPLE:
#   Income   = Rs 50,000 | Expenses = Rs 35,000
#   Ratio    = (35000 / 50000) x 100 = 70%
#   Meaning  : 70% of income is gone before paying any debt
#
# RANGE GUIDE:
#   0% - 50%  → Good    — plenty left for debt repayment
#   50% - 75% → Average — limited money for debt
#   75%+      → High    — very little left for debt payments
#
# ════════════════════════════════════════════════════════════

def calculate_expense_ratio(income: float, expenses: float) -> float:
    if income <= 0:
        return 0.0
    ratio = (expenses / income) * 100
    return round(ratio, 2)


# ════════════════════════════════════════════════════════════
# FUNCTION 3 — Calculate Disposable Income
# ════════════════════════════════════════════════════════════
#
# FORMULA:
#   Disposable Income = Income - Expenses
#
# WHAT IT MEANS:
#   Money remaining after paying all monthly expenses.
#   This amount is available for debt repayment.
#
# EXAMPLE:
#   Income   = Rs 50,000
#   Expenses = Rs 30,000
#   Left     = Rs 20,000 (can be used to repay debt)
#
# ════════════════════════════════════════════════════════════

def calculate_disposable_income(income: float, expenses: float) -> float:
    disposable = income - expenses
    return round(disposable, 2)


# ════════════════════════════════════════════════════════════
# FUNCTION 4 — Calculate Financial Score (0 to 100)
# ════════════════════════════════════════════════════════════
#
# FORMULA:
#   score = 100 - (debt_ratio x 0.4) - (expense_ratio x 0.3)
#
# HOW IT WORKS:
#   Start with a perfect score of 100.
#   Subtract penalty points for:
#     - High debt ratio    (weight = 0.4 → bigger penalty)
#     - High expense ratio (weight = 0.3 → smaller penalty)
#   Final score is clamped between 0 and 100.
#
# EXAMPLE:
#   debt_ratio    = 200%  → penalty = 200 x 0.4 = 80
#   expense_ratio = 60%   → penalty = 60  x 0.3 = 18
#   score         = 100 - 80 - 18 = 2 → Critical
#
# SCORE BANDS:
#   80 - 100 → Excellent
#   60 - 79  → Good
#   40 - 59  → Fair
#   0  - 39  → Critical
#
# ════════════════════════════════════════════════════════════

def calculate_financial_score(income: float, debt: float, expenses: float) -> float:
    if income <= 0:
        return 0.0

    debt_ratio    = (debt     / income) * 100
    expense_ratio = (expenses / income) * 100

    score = 100 - (debt_ratio * 0.4) - (expense_ratio * 0.3)

    # Keep score within valid range
    score = max(0.0, min(100.0, score))
    return round(score, 2)


# ════════════════════════════════════════════════════════════
# FUNCTION 5 — Get Financial Health Status Label
# ════════════════════════════════════════════════════════════

def get_health_status(score: float) -> str:
    if score >= 80:
        return "Excellent"
    elif score >= 60:
        return "Good"
    elif score >= 40:
        return "Fair"
    else:
        return "Critical"


# ════════════════════════════════════════════════════════════
# FUNCTION 6 — Debt Settlement Prediction
# ════════════════════════════════════════════════════════════
#
# WHAT IS SETTLEMENT?
#   Debt settlement means negotiating with the lender to pay
#   LESS than the full amount owed. For example, if you owe
#   Rs 1,00,000 and settle at 60%, you only pay Rs 60,000.
#   The lender waives the remaining Rs 40,000.
#
# HOW WE PREDICT SETTLEMENT PROBABILITY:
#   We use 3 condition checks based on:
#     1. Debt Ratio    — how much debt vs income
#     2. Expense Ratio — how much expenses vs income
#     3. Disposable Income — how much money is left
#
# ── CONDITION TABLE ──
#
#   debt_ratio > 300% AND expense_ratio > 70%
#   → HIGH Probability
#   → Person is severely burdened — lender is more likely
#     to accept settlement than get nothing
#
#   debt_ratio > 150% AND expense_ratio > 50%
#   → MEDIUM Probability
#   → Person is struggling but has some capacity
#     Lender may negotiate partially
#
#   Everything else
#   → LOW Probability
#   → Person has manageable debt — standard repayment
#     is more appropriate than settlement
#
# ── SETTLEMENT PERCENTAGE ESTIMATE ──
#
#   High   → 60% to 80% settlement (lender waives 20-40%)
#   Medium → 40% to 60% settlement (lender waives 40-60%)
#   Low    → 20% to 40% settlement (standard terms apply)
#
# ════════════════════════════════════════════════════════════

def predict_settlement(income: float, debt: float, expenses: float) -> dict:

    # Calculate needed ratios
    debt_ratio        = calculate_debt_ratio(income, debt)
    expense_ratio     = calculate_expense_ratio(income, expenses)
    disposable_income = calculate_disposable_income(income, expenses)

    # ── CONDITION 1: HIGH Probability ──
    # Debt is more than 3x income AND expenses eat 70%+ of income
    # Person is in serious financial distress
    if debt_ratio > 300 and expense_ratio > 70:
        return {
            "settlement_probability": "High Probability",
            "settlement_percentage":  70.0,
            "settlement_message": (
                "Your debt is very high compared to your income and your "
                "expenses leave very little room for repayment. You have a "
                "HIGH chance of qualifying for debt settlement. Lenders are "
                "more likely to accept a reduced payment than risk getting "
                "nothing. Aim to negotiate 60-80% settlement."
            )
        }

    # ── CONDITION 2: HIGH Probability (alternate) ──
    # Debt is extreme (5x income) regardless of expenses
    elif debt_ratio > 500:
        return {
            "settlement_probability": "High Probability",
            "settlement_percentage":  75.0,
            "settlement_message": (
                "Your total debt is more than 5 times your monthly income. "
                "This is a critical situation. You have a HIGH chance of "
                "debt settlement. Contact your lender or a debt relief "
                "agency immediately to begin negotiations."
            )
        }

    # ── CONDITION 3: MEDIUM Probability ──
    # Debt is 1.5x to 3x income AND expenses are 50-70% of income
    elif debt_ratio > 150 and expense_ratio > 50:
        return {
            "settlement_probability": "Medium Probability",
            "settlement_percentage":  50.0,
            "settlement_message": (
                "Your debt level is moderate and your expenses are fairly "
                "high. You have a MEDIUM chance of partial debt settlement. "
                "Some lenders may agree to reduce interest or waive penalties. "
                "Consider debt restructuring or an EMI reduction plan."
            )
        }

    # ── CONDITION 4: MEDIUM Probability (alternate) ──
    # Disposable income is negative — person cannot even cover expenses
    elif disposable_income < 0:
        return {
            "settlement_probability": "Medium Probability",
            "settlement_percentage":  45.0,
            "settlement_message": (
                "Your monthly expenses exceed your income, meaning you are "
                "already in a deficit. This makes debt repayment very "
                "difficult. You have a MEDIUM chance of settlement. "
                "Focus on reducing expenses first and seek financial counseling."
            )
        }

    # ── CONDITION 5: LOW Probability ──
    # Debt is manageable and expenses are under control
    else:
        return {
            "settlement_probability": "Low Probability",
            "settlement_percentage":  25.0,
            "settlement_message": (
                "Your financial situation appears manageable. Your debt "
                "and expenses are within acceptable limits. Settlement is "
                "unlikely to be needed. Focus on a structured repayment "
                "plan and budgeting to become debt-free faster."
            )
        }


# ════════════════════════════════════════════════════════════
# FUNCTION 7 — Run Full Prediction (called by main.py)
# ════════════════════════════════════════════════════════════
#
# This is the main entry function.
# Calls all functions above and returns one complete result.
#
# INPUT:
#   income   → monthly income (float)
#   debt     → total outstanding debt (float)
#   expenses → monthly expenses (float)
#
# OUTPUT: dictionary with all calculated values
#
# ════════════════════════════════════════════════════════════

def run_prediction(income: float, debt: float, expenses: float) -> dict:

    # Step 1 — Basic calculations
    debt_ratio        = calculate_debt_ratio(income, debt)
    expense_ratio     = calculate_expense_ratio(income, expenses)
    disposable_income = calculate_disposable_income(income, expenses)
    financial_score   = calculate_financial_score(income, debt, expenses)
    health_status     = get_health_status(financial_score)

    # Step 2 — Settlement prediction
    settlement        = predict_settlement(income, debt, expenses)

    # Step 3 — Return everything as one dictionary
    return {
        "debt_ratio":             debt_ratio,
        "expense_ratio":          expense_ratio,
        "disposable_income":      disposable_income,
        "financial_score":        financial_score,
        "health_status":          health_status,
        "settlement_probability": settlement["settlement_probability"],
        "settlement_percentage":  settlement["settlement_percentage"],
        "settlement_message":     settlement["settlement_message"]
    }


# ════════════════════════════════════════════════════════════
# TEST — Run directly to test all 3 scenarios
# Command: python prediction.py
# ════════════════════════════════════════════════════════════

if __name__ == "__main__":

    # Define 3 test cases covering all probability levels
    test_cases = [
        {
            "label"   : "Test 1 — HIGH Probability",
            "income"  : 30000,
            "debt"    : 500000,
            "expenses": 25000
        },
        {
            "label"   : "Test 2 — MEDIUM Probability",
            "income"  : 50000,
            "debt"    : 150000,
            "expenses": 30000
        },
        {
            "label"   : "Test 3 — LOW Probability",
            "income"  : 80000,
            "debt"    : 50000,
            "expenses": 25000
        }
    ]

    for test in test_cases:

        print("\n" + "=" * 58)
        print(f"  {test['label']}")
        print("=" * 58)
        print(f"  Income   : Rs {test['income']:,}")
        print(f"  Debt     : Rs {test['debt']:,}")
        print(f"  Expenses : Rs {test['expenses']:,}")
        print("-" * 58)

        result = run_prediction(test["income"], test["debt"], test["expenses"])

        print(f"  Debt Ratio        : {result['debt_ratio']}%")
        print(f"  Expense Ratio     : {result['expense_ratio']}%")
        print(f"  Disposable Income : Rs {result['disposable_income']:,}")
        print(f"  Financial Score   : {result['financial_score']} / 100")
        print(f"  Health Status     : {result['health_status']}")
        print(f"  Settlement        : {result['settlement_probability']}")
        print(f"  Settlement %      : {result['settlement_percentage']}%")
        print(f"  Message           : {result['settlement_message'][:60]}...")
        print("=" * 58)
