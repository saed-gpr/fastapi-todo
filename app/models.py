from app.database import Base
from sqlalchemy import Integer, String, Boolean, Column

class Todo(Base):
    __tablename__ = 'todos'

    id = Column(Integer, primary_key=True)
    title = Column(String(100))
    description = Column(String(255), nullable=True)
    is_completed = Column(Boolean, default=False)