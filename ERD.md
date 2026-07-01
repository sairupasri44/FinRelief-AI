# Entity Relationship Diagram
# AI Powered Debt Relief and Financial Recovery Platform

## ERD (Mermaid Diagram)

```mermaid
erDiagram

    USER {
        int user_id PK
        string username
        string password
    }

    FINANCIAL_DATA {
        int finance_id PK
        int user_id FK
        float income
        float debt
        float expenses
        float financial_score
    }

    AI_ANALYSIS {
        int analysis_id PK
        int finance_id FK
        string health
        string settlement
        text suggestion
    }

    USER ||--o{ FINANCIAL_DATA : "has"
    FINANCIAL_DATA ||--o{ AI_ANALYSIS : "generates"
```

---

## Relationships Explained

### 1. USER → FINANCIAL_DATA (One-to-Many)
- One **User** can have **many Financial Data** records (e.g., updated monthly).
- Each **Financial_Data** record belongs to exactly **one User**.
- Linked via `user_id` as a Foreign Key in the `FINANCIAL_DATA` table.

### 2. FINANCIAL_DATA → AI_ANALYSIS (One-to-Many)
- One **Financial_Data** record can generate **many AI Analysis** results (e.g., multiple analysis runs over time).
- Each **AI_Analysis** belongs to exactly **one Financial_Data** record.
- Linked via `finance_id` as a Foreign Key in the `AI_ANALYSIS` table.

---

## Table Definitions

### USER Table
| Column    | Type    | Constraint  | Description              |
|-----------|---------|-------------|--------------------------|
| user_id   | INT     | PRIMARY KEY | Unique ID for each user  |
| username  | VARCHAR | NOT NULL    | Login username           |
| password  | VARCHAR | NOT NULL    | Hashed password          |

### FINANCIAL_DATA Table
| Column          | Type    | Constraint  | Description                        |
|-----------------|---------|-------------|------------------------------------|
| finance_id      | INT     | PRIMARY KEY | Unique ID for financial record     |
| user_id         | INT     | FOREIGN KEY | Links to USER table                |
| income          | FLOAT   | NOT NULL    | Monthly income of the user         |
| debt            | FLOAT   | NOT NULL    | Total outstanding debt             |
| expenses        | FLOAT   | NOT NULL    | Monthly expenses                   |
| financial_score | FLOAT   |             | Calculated financial health score  |

### AI_ANALYSIS Table
| Column      | Type    | Constraint  | Description                        |
|-------------|---------|-------------|------------------------------------|
| analysis_id | INT     | PRIMARY KEY | Unique ID for each analysis run    |
| finance_id  | INT     | FOREIGN KEY | Links to FINANCIAL_DATA table      |
| health      | VARCHAR |             | Financial health status (Good/Bad) |
| settlement  | VARCHAR |             | Suggested settlement percentage    |
| suggestion  | TEXT    |             | AI-generated recovery suggestion   |

---

## Relationship Summary Table

| From Table     | To Table       | Relationship | Foreign Key |
|----------------|----------------|--------------|-------------|
| USER           | FINANCIAL_DATA | One-to-Many  | user_id     |
| FINANCIAL_DATA | AI_ANALYSIS    | One-to-Many  | finance_id  |

---

## Existing Project Tables (models.py)

Your project already has these mapped tables in SQLAlchemy:

```
Borrower (borrowers)
    id, name, email, monthly_income, monthly_expenses
        |
        | One-to-Many
        v
Loan (loans)
    id, borrower_id(FK), loan_name, loan_amount,
    outstanding_amount, emi, interest_rate, overdue_months, status
        |
        | One-to-Many
        v
NegotiationHistory (history)
    id, loan_id(FK), generated_letter, settlement_percentage
```

---
*Generated for AI Debt Relief Platform — Student Project*
