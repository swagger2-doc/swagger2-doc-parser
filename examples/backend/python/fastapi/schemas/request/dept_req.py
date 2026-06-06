"""Dept request schemas"""
from pydantic import BaseModel
from typing import Optional


class DeptCreate(BaseModel):
    name: str
    parentId: Optional[int] = None
    sortOrder: int = 0