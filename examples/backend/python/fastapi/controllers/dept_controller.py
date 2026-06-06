"""Dept routes — route definitions only (no business logic)."""
from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from utils.db import get_db
from schemas.request.dept_req import DeptCreate
from services.dept_service import get_dept_tree, get_dept_detail, create_dept, update_dept, delete_dept

router = APIRouter(prefix="/api/v1/dept", tags=["DeptController"])


@router.get("/tree", response_model=dict)
def dept_tree(db: Session = Depends(get_db)):
    return get_dept_tree(db)


@router.get("/{dept_id}")
def dept_detail(dept_id: int, db: Session = Depends(get_db)):
    return get_dept_detail(db, dept_id)


@router.post("")
def dept_create(body: DeptCreate, db: Session = Depends(get_db)):
    return create_dept(db, body)


@router.put("/{dept_id}")
def dept_update(dept_id: int, body: DeptCreate, db: Session = Depends(get_db)):
    return update_dept(db, dept_id, body)


@router.delete("/{dept_id}")
def dept_delete(dept_id: int, db: Session = Depends(get_db)):
    return delete_dept(db, dept_id)