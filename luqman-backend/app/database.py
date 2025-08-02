from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker
from base import Base
import os

# Database URL: injected by Render (or fallback to local SQLite for testing)
DATABASE_URL = os.getenv("DATABASE_URL", "sqlite:///./test.db")

# Connection args only needed for SQLite
connect_args = {"check_same_thread": False} if DATABASE_URL.startswith("sqlite") else {}

# Create the SQLAlchemy engine
engine = create_engine(DATABASE_URL, connect_args=connect_args)

# Create session factory
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

# Dependency to be used with FastAPI routes
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()
