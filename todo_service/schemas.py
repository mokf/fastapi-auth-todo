from pydantic import BaseModel

class TaskBase(BaseModel):
    title: str
    description: str

class TaskCreate(TaskBase):
    pass

class TaskUpdate(BaseModel):
    status: str

class TaskResponse(TaskBase):
    id: int
    status: str
    user_id: int

    class Config:
        from_attributes = True