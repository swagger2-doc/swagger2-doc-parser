"""User dataclass model."""
from dataclasses import dataclass
from typing import Optional


@dataclass
class User:
    user_id: Optional[int] = None
    username: Optional[str] = None
    password: Optional[str] = None
    nickname: Optional[str] = None
    mobile: Optional[str] = None
    email: Optional[str] = None
    status: Optional[int] = None
    dept_id: Optional[int] = None
    del_flag: Optional[int] = 0
    create_time: Optional[str] = None
    update_time: Optional[str] = None
