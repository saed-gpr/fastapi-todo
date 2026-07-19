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
async def create_todo (todo : crud.TodoCreate, db : get_db):
    return await crud.create_todo(db, todo)

@app.get('/todos', response_model=list[schemas.TodoResponse])
async def get_todos(db : AsyncSession = Depends(get_db)):
    return await crud.get_todos(db)