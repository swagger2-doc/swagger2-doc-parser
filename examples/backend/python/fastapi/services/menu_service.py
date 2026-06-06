"""Menu service — business logic layer."""
from sqlalchemy.orm import Session
from schemas.request.menu_req import MenuCreate
from dao.menu_dao import MenuDAO


def get_menu_tree(db: Session) -> dict:
    rows = MenuDAO.get_tree(db)
    return {"code": 0, "msg": "ok", "data": [r.__dict__ for r in rows]}


def get_menu_detail(db: Session, menu_id: int) -> dict:
    row = MenuDAO.get_by_id(db, menu_id)
    if not row:
        return {"code": 404, "msg": "not found", "data": None}
    return {"code": 0, "msg": "ok", "data": row.__dict__}


def create_menu(db: Session, body: MenuCreate) -> dict:
    MenuDAO.create(db, body.dict())
    return {"code": 0, "msg": "created", "data": None}


def update_menu(db: Session, menu_id: int, body: MenuCreate) -> dict:
    menu = MenuDAO.get_by_id(db, menu_id)
    if not menu:
        return {"code": 404, "msg": "not found", "data": None}
    MenuDAO.update(db, menu, body.dict(exclude_unset=True))
    return {"code": 0, "msg": "updated", "data": None}


def delete_menu(db: Session, menu_id: int) -> dict:
    MenuDAO.delete(db, menu_id)
    return {"code": 0, "msg": "deleted", "data": None}