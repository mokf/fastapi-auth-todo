import os
import requests
from fastapi import FastAPI, Depends, HTTPException, status
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from sqlalchemy.orm import Session
from sqlalchemy import select

import models, schemas, database

models.Base.metadata.create_all(bind=database.engine)

app = FastAPI(title="Todo Service")

AUTH_SERVICE_URL = os.getenv("AUTH_SERVICE_URL", "http://localhost:8001")

security = HTTPBearer()

def get_current_user_id(credentials: HTTPAuthorizationCredentials = Depends(security)):
    """
    Validates the token by making a request to the Auth Service.
    Returns user_id if the token is ok.
    """
    token = credentials.credentials
    try:
        response = requests.get(
            f"{AUTH_SERVICE_URL}/me",
            headers={"Authorization": f"Bearer {token}"}
        )
        if response.status_code == 200:
            user_data = response.json()
            return user_data["id"]
        else:
            raise HTTPException(status_code=401, detail="Invalid token (Auth Service rejected)")
    except requests.exceptions.RequestException:
        raise HTTPException(status_code=503, detail="Auth Service unavailable")



@app.post("/tasks", response_model=schemas.TaskResponse)
def create_task(
        task: schemas.TaskCreate,
        user_id: int = Depends(get_current_user_id),
        db: Session = Depends(database.get_db)
):
    new_task = models.Task(**task.dict(), user_id=user_id)
    db.add(new_task)
    db.commit()
    db.refresh(new_task)
    return new_task


@app.get("/tasks", response_model=list[schemas.TaskResponse])
def read_tasks(
        user_id: int = Depends(get_current_user_id),
        db: Session = Depends(database.get_db)
):
    # Фільтруємо завдання ТІЛЬКИ поточного юзера
    stmt = select(models.Task).where(models.Task.user_id == user_id)
    return db.scalars(stmt).all()


@app.patch("/tasks/{task_id}", response_model=schemas.TaskResponse)
def update_task_status(
        task_id: int,
        task_update: schemas.TaskUpdate,
        user_id: int = Depends(get_current_user_id),
        db: Session = Depends(database.get_db)
):
    stmt = select(models.Task).where(models.Task.id == task_id)
    task = db.scalar(stmt)

    if not task:
        raise HTTPException(status_code=404, detail="Task not found")

    if task.user_id != user_id:
        raise HTTPException(status_code=403, detail="Not authorized to update this task")

    task.status = task_update.status
    db.commit()
    db.refresh(task)
    return task