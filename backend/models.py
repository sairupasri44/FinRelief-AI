from sqlalchemy import Column, Integer, String, Float
from sqlalchemy.orm import declarative_base

Base = declarative_base()

class User(Base):
    __tablename__ = "users"

    id               = Column(Integer, primary_key=True, index=True)
    username         = Column(String,  nullable=False)
    email            = Column(String,  unique=True, nullable=False)
    hashed_password  = Column(String,  nullable=False)
    monthly_income   = Column(Float,   default=0.0)
    monthly_expenses = Column(Float,   default=0.0)
