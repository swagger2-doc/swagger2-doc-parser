"""Role request schemas."""
from dataclasses import dataclass
from typing import Optional


@dataclass
class RoleSchema:
    """Response schema for Role."""
    role_id: Optional[int] = None
    role_name: Optional[str] = None
    role_key: Optional[str] = None
    status: Optional[int] = None
    create_time: Optional[str] = None


@dataclass
class RoleCreateSchema:
    """Request schema for creating a Role."""
    role_name: str = ""
    role_key: str = ""
    status: int = 0