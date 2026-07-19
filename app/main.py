from fastapi import Depends, FastAPI, HTTPException
from fastapi import Depends, FastAPI
from sqlalchemy.ext.asyncio import AsyncSession
from database import SessionLocal
import crud
import schemas

app = FastAPI()

async def get_db():
    async with SessionLocal() as session:
        yield session

@app.post('/todos', response_model= schemas.TodoResponse)
async def create_todo (todo : schemas.TodoCreate, db : AsyncSession = Depends(get_db)):
    return await crud.create_todo(db, todo)

@app.get('/todos', response_model=list[schemas.TodoResponse])
async def get_todos(db : AsyncSession = Depends(get_db)):
    return await crud.get_todos(db)

@app.put('/todos/{todo_id}', response_model=schemas.TodoResponse)
async def update_todo(todo_id : int, db : AsyncSession = Depends(get_db)):
    db_todo = await crud.update_todo_status(db=db, todo_id=todo_id)
    if db_todo in None:
        from fastapi import HTTPException
        raise HTTPException(status_code=404, detail='ther is no todo')
    return db_todo

@app.delete('/todos/{todo_id}')
async def delete_todo(todo_id : int, db: AsyncSession = Depends(get_db)):
    success = await crud.delete_todo(db=db, todo_id=todo_id)
    if not success:
        from fastapi import HTTPException
        raise HTTPException(status_code=404, detail='there is no todo')
    return {"message" : "Deleted"}

