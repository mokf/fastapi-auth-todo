from fastapi import FastAPI, Depends, HTTPException
from sqlalchemy.orm import Session
import models
from database import engine, get_db

# Створюємо таблиці в БД автоматично при старті
models.Base.metadata.create_all(bind=engine)

app = FastAPI(title="Auth Service")

@app.get("/health")
def health_check():
    return {"status": "Auth Service is running"}