from pydantic import BaseModel


class TodoBase(BaseModel):
    title : str
    description : str | None = None

class TodoCreate(TodoBase):
    title: str
    description: str | None = None
    is_completed: bool = False

class TodoResponse(TodoBase):
    id : int
    is_completed : bool

    model_config = {
        "from_attributes": True
    }