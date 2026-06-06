"""Role request schemas"""
from pydantic import BaseModel
from typing import Optional


class RoleCreate(BaseModel):
    roleName: str
    roleCode: str
    roleDesc: Optional[str] = None


class RoleUpdate(BaseModel):
    roleName: Optional[str] = None
    roleCode: Optional[str] = None
    roleDesc: Optional[str] = None