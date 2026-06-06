"""Role routes — route definitions only (no business logic)."""
from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from utils.db import get_db
from schemas.request.role_req import RoleCreate, RoleUpdate
from services.role_service import (
    get_role_page, get_role_list, get_role_detail,
    create_role, update_role, delete_role,
)

router = APIRouter(prefix="/api/v1/role", tags=["RoleController"])


@router.get("/page")
def role_page(db: Session = Depends(get_db)):
    return get_role_page(db)


@router.get("/list")
def role_list(db: Session = Depends(get_db)):
    return get_role_list(db)


@router.get("/{role_id}")
def role_detail(role_id: int, db: Session = Depends(get_db)):
    return get_role_detail(db, role_id)


@router.post("")
def role_create(body: RoleCreate, db: Session = Depends(get_db)):
    return create_role(db, body)


@router.put("/{role_id}")
def role_update(role_id: int, body: RoleUpdate, db: Session = Depends(get_db)):
    return update_role(db, role_id, body)


@router.delete("/{role_id}")
def role_delete(role_id: int, db: Session = Depends(get_db)):
    return delete_role(db, role_id)