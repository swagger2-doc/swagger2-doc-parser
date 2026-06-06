"""Menu request schemas"""
from pydantic import BaseModel
from typing import Optional


class MenuCreate(BaseModel):
    name: str
    parentId: Optional[int] = None
    path: Optional[str] = None
    icon: Optional[str] = None
    sortOrder: int = 0
    type: Optional[str] = None
    permission: Optional[str] = None
