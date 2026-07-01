import os
from dotenv import load_dotenv
import google.generativeai as genai

# Load environment variables
load_dotenv()

# Configure Gemini
genai.configure(api_key=os.getenv("GEMINI_API_KEY"))

# Load model
model = genai.GenerativeModel("gemini-2.5-flash")


def generate_advice(
    income,
    expenses,
    debt,
    emi,
    debt_ratio,
    score,
    health,
    overdue_months,
    settlement
):
    prompt = f"""
You are an expert financial advisor.

Customer Details:
Income: ₹{income}
Monthly Expenses: ₹{expenses}
Total Debt: ₹{debt}
Monthly EMI: ₹{emi}
Debt-to-Income Ratio: {debt_ratio}%
Financial Score: {score}
Health Status: {health}
Overdue Months: {overdue_months}
Estimated Settlement: {settlement}%

Instructions:
- Give ONLY TWO short sentences.
- Maximum 30 words per sentence.
- No headings.
- No bullet points.
- No numbering.
- No markdown.
- First sentence: financial recovery advice.
- Second sentence: debt repayment or settlement advice.
"""

    try:
        response = model.generate_content(prompt)

        if response.text:
            return response.text.strip()

        return "Unable to generate financial advice."

    except Exception as e:
        print("Gemini Error:", e)
        return (
            "Reduce unnecessary expenses and prioritize timely EMI payments. "
            "Contact your lender to discuss repayment or settlement options."
        )