"""Role service — business logic layer."""
from sqlalchemy.orm import Session
from schemas.request.role_req import RoleCreate, RoleUpdate
from dao.role_dao import RoleDAO


def get_role_page(db: Session) -> dict:
    rows = RoleDAO.get_page(db)
    return {"code": 0, "msg": "ok", "data": [r.__dict__ for r in rows]}


def get_role_list(db: Session) -> dict:
    rows = RoleDAO.get_list(db)
    return {"code": 0, "msg": "ok", "data": [r.__dict__ for r in rows]}


def get_role_detail(db: Session, role_id: int) -> dict:
    row = RoleDAO.get_by_id(db, role_id)
    if not row:
        return {"code": 404, "msg": "not found", "data": None}
    return {"code": 0, "msg": "ok", "data": row.__dict__}


def create_role(db: Session, body: RoleCreate) -> dict:
    RoleDAO.create(db, body.dict())
    return {"code": 0, "msg": "created", "data": None}


def update_role(db: Session, role_id: int, body: RoleUpdate) -> dict:
    role = RoleDAO.get_by_id(db, role_id)
    if not role:
        return {"code": 404, "msg": "not found", "data": None}
    RoleDAO.update(db, role, body.dict(exclude_unset=True))
    return {"code": 0, "msg": "updated", "data": None}


def delete_role(db: Session, role_id: int) -> dict:
    RoleDAO.delete(db, role_id)
    return {"code": 0, "msg": "deleted", "data": None}