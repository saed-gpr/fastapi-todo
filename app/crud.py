from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select
from models import Todo
from schemas import TodoCreate

async def create_todo(db: AsyncSession, todo: TodoCreate):
    db_todo = Todo(**todo.model_dump()) 
    db.add(db_todo)
    await db.commit()   
    await db.refresh(db_todo) 
    return db_todo

async def get_todos(db: AsyncSession): 
    result = await db.execute(select(Todo)) 
    return result.scalars().all()
