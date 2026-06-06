"""Post request schemas"""
from pydantic import BaseModel
from typing import Optional


class PostCreate(BaseModel):
    postName: str
    postCode: str
    postSort: int = 0


class PostUpdate(BaseModel):
    postName: Optional[str] = None
    postCode: Optional[str] = None
    postSort: Optional[int] = None
