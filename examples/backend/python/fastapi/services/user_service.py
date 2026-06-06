"""User service — business logic layer."""
from sqlalchemy.orm import Session
from schemas.request.user_req import UserCreate, UserUpdate
from dao.user_dao import UserDAO


class UserService:

    @staticmethod
    def get_page(db: Session) -> dict:
        rows = UserDAO.get_page(db)
        return {"code": 0, "msg": "ok", "data": rows}

    @staticmethod
    def get_list(db: Session) -> dict:
        rows = UserDAO.get_list(db)
        return {"code": 0, "msg": "ok", "data": rows}

    @staticmethod
    def get_detail(db: Session, user_id: int) -> dict:
        row = UserDAO.get_by_id(db, user_id)
        if not row:
            return {"code": 404, "msg": "not found", "data": None}
        return {"code": 0, "msg": "ok", "data": row}

    @staticmethod
    def create(db: Session, body: UserCreate) -> dict:
        UserDAO.create(db, body.dict())
        return {"code": 0, "msg": "created", "data": None}

    @staticmethod
    def update(db: Session, user_id: int, body: UserUpdate) -> dict:
        UserDAO.update(db, user_id, body.dict(exclude_unset=True))
        return {"code": 0, "msg": "updated", "data": None}

    @staticmethod
    def delete(db: Session, user_id: int) -> dict:
        UserDAO.delete(db, user_id)
        return {"code": 0, "msg": "deleted", "data": None}