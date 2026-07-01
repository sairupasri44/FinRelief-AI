from pydantic import BaseModel

class UserRegister(BaseModel):
    username:         str
    email:            str
    password:         str
    monthly_income:   float
    monthly_expenses: float

class UserLogin(BaseModel):
    email:    str
    password: str

class AnalyzeRequest(BaseModel):
    income:         float
    debt:           float
    expenses:       float
    emi:            float
    overdue_months: int

class AnalysisResult(BaseModel):
    debt_ratio:             float
    expense_ratio:          float
    disposable_income:      float
    financial_score:        float
    health:                 str
    settlement_probability: str
    settlement_percentage:  float
    settlement_message:     str
    suggestion:             str
