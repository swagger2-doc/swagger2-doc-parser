"""Role dataclass model."""
from dataclasses import dataclass
from typing import Optional


@dataclass
class Role:
    role_id: Optional[int] = None
    role_name: Optional[str] = None
    role_key: Optional[str] = None
    status: Optional[int] = None
    del_flag: Optional[int] = 0
    create_time: Optional[str] = None
    update_time: Optional[str] = None
