from fastapi import Depends, FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi import Depends, FastAPI
from sqlalchemy.ext.asyncio import AsyncSession
from app.database import SessionLocal
from app import crud, schemas
from app.database import engine, Base
from contextlib import asynccontextmanager


#app = FastAPI()

@asynccontextmanager
async def lifespan(app: FastAPI):
    async with engine.begin() as conn:
        await conn.run_sync(Base.metadata.create_all)
    yield

app = FastAPI(lifespan=lifespan)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

async def get_db():
    async with SessionLocal() as session:
        yield session

# create
@app.post('/todos', response_model= schemas.TodoResponse)
async def create_todo (todo : schemas.TodoCreate, db : AsyncSession = Depends(get_db)):
    return await crud.create_todo(db, todo)
# get
@app.get('/todos', response_model=list[schemas.TodoResponse])
async def get_todos(db : AsyncSession = Depends(get_db)):
    return await crud.get_todos(db)

# update
@app.put('/todos/{todo_id}', response_model=schemas.TodoResponse)
async def update_todo(todo_id : int, todo_update: schemas.TodoCreate, db: AsyncSession = Depends(get_db)):
    db_todo = await crud.update_todo(db=db, todo_id=todo_id, todo_data=todo_update)
    if db_todo is None:
        raise HTTPException(status_code=404, detail='Todo not found')
    return db_todo

# delete
@app.delete('/todos/{todo_id}')
async def delete_todo(todo_id : int, db: AsyncSession = Depends(get_db)):
    success = await crud.delete_todo(db=db, todo_id=todo_id)
    if not success:
        from fastapi import HTTPException
        raise HTTPException(status_code=404, detail='there is no todo')
    return {"message" : "Deleted"}

