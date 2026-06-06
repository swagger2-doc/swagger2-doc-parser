"""User request schemas."""
from dataclasses import dataclass
from typing import Optional


@dataclass
class UserSchema:
    """Response schema for User."""
    user_id: Optional[int] = None
    username: Optional[str] = None
    nickname: Optional[str] = None
    mobile: Optional[str] = None
    email: Optional[str] = None
    status: Optional[int] = None
    dept_id: Optional[int] = None
    create_time: Optional[str] = None


@dataclass
class UserCreateSchema:
    """Request schema for creating a User."""
    username: str = ""
    password: str = ""
    nickname: str = ""
    mobile: str = ""
    dept_id: int = 0