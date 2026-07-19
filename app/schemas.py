from pydantic import BaseModel


class TodoBase(BaseModel):
    title : str
    description : str | None = None

class TodoCreate(TodoBase):
    pass

class TodoResponse(TodoBase):
    id : int
    is_completed : bool

    model_config = {
        'from_attributes': True
    }