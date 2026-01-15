from sqlalchemy.orm import Mapped, mapped_column
from sqlalchemy import String, Integer
from database import Base

class Task(Base):
    __tablename__ = "tasks"

    id: Mapped[int] = mapped_column(primary_key=True, index=True)
    title: Mapped[str] = mapped_column(String, index=True)
    description: Mapped[str] = mapped_column(String)
    status: Mapped[str] = mapped_column(String, default="todo") # todo, in_progress, done
    user_id: Mapped[int] = mapped_column(Integer, index=True) # Логічний зв'язок з Auth сервісом