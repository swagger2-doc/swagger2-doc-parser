"""Dept service — business logic layer."""
from sqlalchemy.orm import Session
from schemas.request.dept_req import DeptCreate
from dao.dept_dao import DeptDAO


def get_dept_tree(db: Session) -> dict:
    rows = DeptDAO.get_tree(db)
    return {"code": 0, "msg": "ok", "data": [r.__dict__ for r in rows]}


def get_dept_detail(db: Session, dept_id: int) -> dict:
    row = DeptDAO.get_by_id(db, dept_id)
    if not row:
        return {"code": 404, "msg": "not found", "data": None}
    return {"code": 0, "msg": "ok", "data": row.__dict__}


def create_dept(db: Session, body: DeptCreate) -> dict:
    DeptDAO.create(db, body.dict())
    return {"code": 0, "msg": "created", "data": None}


def update_dept(db: Session, dept_id: int, body: DeptCreate) -> dict:
    dept = DeptDAO.get_by_id(db, dept_id)
    if not dept:
        return {"code": 404, "msg": "not found", "data": None}
    DeptDAO.update(db, dept, body.dict(exclude_unset=True))
    return {"code": 0, "msg": "updated", "data": None}


def delete_dept(db: Session, dept_id: int) -> dict:
    DeptDAO.delete(db, dept_id)
    return {"code": 0, "msg": "deleted", "data": None}