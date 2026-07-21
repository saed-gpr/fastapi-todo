from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select
from app.models import Todo
from app.schemas import TodoCreate

async def create_todo(db: AsyncSession, todo: TodoCreate):
    db_todo = Todo(**todo.model_dump()) 
    db.add(db_todo)
    await db.commit()   
    await db.refresh(db_todo) 
    return db_todo

async def get_todos(db: AsyncSession): 
    result = await db.execute(select(Todo)) 
    return result.scalars().all()

async def update_todo(db: AsyncSession, todo_id: int, todo_data: TodoCreate):
    query = await db.execute(select(Todo).where(Todo.id == todo_id))
    db_todo = query.scalars().first()

    if db_todo:
        db_todo.title = todo_data.title
        db_todo.description = todo_data.description
        db_todo.is_completed = todo_data.is_completed
        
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