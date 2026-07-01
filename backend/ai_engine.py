# ai_engine.py
# ─────────────────────────────────────────────────────────────
# Google Gemini AI Engine — FinRelief AI
# ─────────────────────────────────────────────────────────────
#
# PURPOSE:
#   Takes income, debt, expenses as input.
#   Sends a prompt to Google Gemini API.
#   Returns 2-line professional financial recovery advice.
#
# REQUIRES:
#   pip install google-generativeai python-dotenv
#
# ENV FILE (.env):
#   GEMINI_API_KEY=your_key_here
#
# ─────────────────────────────────────────────────────────────

from google import genai
from dotenv import load_dotenv
import os

load_dotenv()
GEMINI_API_KEY = os.getenv("GEMINI_API_KEY")

client = genai.Client(api_key=GEMINI_API_KEY)


# ════════════════════════════════════════════════════════════
# MAIN FUNCTION — get_financial_advice()
# ════════════════════════════════════════════════════════════
#
# INPUT:
#   income   (float) → monthly income in rupees
#   debt     (float) → total outstanding debt in rupees
#   expenses (float) → monthly expenses in rupees
#
# OUTPUT:
#   str → 2-line professional financial advice from Gemini
#
# HOW IT WORKS:
#   1. Calculates disposable income = income - expenses
#   2. Builds a structured prompt with the financial data
#   3. Sends the prompt to Gemini API
#   4. Returns the 2-line advice text
#
# ════════════════════════════════════════════════════════════

def get_financial_advice(income: float, debt: float, expenses: float) -> str:

    # Calculate disposable income
    disposable = income - expenses

    # ── Build the Gemini prompt ──
    # We give Gemini the financial data and ask for
    # a short 2-line professional response
    prompt = f"""
You are a professional financial advisor specializing in debt relief.

A client has the following financial situation:
- Monthly Income    : Rs {income:,.0f}
- Total Debt        : Rs {debt:,.0f}
- Monthly Expenses  : Rs {expenses:,.0f}
- Disposable Income : Rs {disposable:,.0f}

Give exactly 2 short professional sentences:
1. One sentence on their financial recovery strategy.
2. One sentence on their debt negotiation approach.

Be direct, clear, and encouraging. No bullet points. Plain text only.
"""

    try:
        response = client.models.generate_content(
            model="gemini-2.0-flash",
            contents=prompt
        )
        return response.text.strip()
    except Exception as e:
        return f"Financial advice unavailable at this time. Please try again later."


# ════════════════════════════════════════════════════════════
# TEST — Run directly to test Gemini connection
# Command: python ai_engine.py
# ════════════════════════════════════════════════════════════

if __name__ == "__main__":

    print("=" * 55)
    print("   FinRelief AI — Gemini AI Engine Test")
    print("=" * 55)

    # Test Case 1 — Critical situation
    print("\n📌 Test Case 1: High Debt Situation")
    print("-" * 55)
    advice = get_financial_advice(
        income   = 30000,
        debt     = 500000,
        expenses = 25000
    )
    print(f"Income   : Rs 30,000")
    print(f"Debt     : Rs 5,00,000")
    print(f"Expenses : Rs 25,000")
    print(f"\n🤖 Gemini Advice:\n{advice}")

    print("\n" + "=" * 55)

    # Test Case 2 — Moderate situation
    print("\n📌 Test Case 2: Moderate Debt Situation")
    print("-" * 55)
    advice = get_financial_advice(
        income   = 60000,
        debt     = 150000,
        expenses = 30000
    )
    print(f"Income   : Rs 60,000")
    print(f"Debt     : Rs 1,50,000")
    print(f"Expenses : Rs 30,000")
    print(f"\n🤖 Gemini Advice:\n{advice}")

    print("\n" + "=" * 55)

    # Test Case 3 — Good situation
    print("\n📌 Test Case 3: Healthy Financial Situation")
    print("-" * 55)
    advice = get_financial_advice(
        income   = 80000,
        debt     = 40000,
        expenses = 25000
    )
    print(f"Income   : Rs 80,000")
    print(f"Debt     : Rs 40,000")
    print(f"Expenses : Rs 25,000")
    print(f"\n🤖 Gemini Advice:\n{advice}")

    print("\n" + "=" * 55)
