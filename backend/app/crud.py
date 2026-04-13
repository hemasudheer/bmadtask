import uuid
from typing import Optional, Sequence

from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from app.models import Todo
from app.schemas import TodoCreate, TodoUpdate


async def get_todos(
    db: AsyncSession, completed: Optional[bool] = None
) -> Sequence[Todo]:
    stmt = select(Todo).order_by(Todo.created_at.desc())
    if completed is not None:
        stmt = stmt.where(Todo.completed == completed)
    result = await db.execute(stmt)
    return result.scalars().all()


async def get_todo(db: AsyncSession, todo_id: uuid.UUID) -> Optional[Todo]:
    result = await db.execute(select(Todo).where(Todo.id == todo_id))
    return result.scalar_one_or_none()


async def create_todo(db: AsyncSession, payload: TodoCreate) -> Todo:
    todo = Todo(title=payload.title, description=payload.description)
    db.add(todo)
    await db.commit()
    await db.refresh(todo)
    return todo


async def update_todo(
    db: AsyncSession, todo: Todo, payload: TodoUpdate
) -> Todo:
    data = payload.model_dump(exclude_unset=True)
    for field, value in data.items():
        setattr(todo, field, value)
    await db.commit()
    await db.refresh(todo)
    return todo


async def delete_todo(db: AsyncSession, todo: Todo) -> None:
    await db.delete(todo)
    await db.commit()
