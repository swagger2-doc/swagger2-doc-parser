"""User request schemas"""
from pydantic import BaseModel
from typing import Optional


class UserCreate(BaseModel):
    username: str
    password: str
    nickname: Optional[str] = None
    mobile: Optional[str] = None
    deptId: Optional[int] = None


class UserUpdate(BaseModel):
    nickname: Optional[str] = None
    mobile: Optional[str] = None
    email: Optional[str] = None
    status: Optional[int] = None