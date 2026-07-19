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

async def update_todo_status(db , todo_id : int):
    query = await db.execute(select(Todo).where(Todo.id == todo_id))
    db_todo = query.scalars().first()

    if db_todo:
        db_todo.is_completed = not db_todo.is_completed
        await db.commit()
        await db.refresh(db_todo)
    return db_todo

async def delete_todo(db : AsyncSession, todo_id : int):
    query = await db.execute(select(Todo).where(Todo.id == todo_id))
    db_todo = query.scalars().first()

    if db_todo:
        await db.delete(db_todo)
        await db.commit()
        return True
    
    return False