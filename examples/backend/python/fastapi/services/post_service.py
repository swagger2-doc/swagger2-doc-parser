"""Post service — business logic layer."""
from sqlalchemy.orm import Session
from schemas.request.post_req import PostCreate, PostUpdate
from dao.post_dao import PostDAO


def get_post_page(db: Session) -> dict:
    rows = PostDAO.get_page(db)
    return {"code": 0, "msg": "ok", "data": [r.__dict__ for r in rows]}


def get_post_list(db: Session) -> dict:
    rows = PostDAO.get_list(db)
    return {"code": 0, "msg": "ok", "data": [r.__dict__ for r in rows]}


def get_post_detail(db: Session, post_id: int) -> dict:
    row = PostDAO.get_by_id(db, post_id)
    if not row:
        return {"code": 404, "msg": "not found", "data": None}
    return {"code": 0, "msg": "ok", "data": row.__dict__}


def create_post(db: Session, body: PostCreate) -> dict:
    PostDAO.create(db, body.dict())
    return {"code": 0, "msg": "created", "data": None}


def update_post(db: Session, post_id: int, body: PostUpdate) -> dict:
    post = PostDAO.get_by_id(db, post_id)
    if not post:
        return {"code": 404, "msg": "not found", "data": None}
    PostDAO.update(db, post, body.dict(exclude_unset=True))
    return {"code": 0, "msg": "updated", "data": None}


def delete_post(db: Session, post_id: int) -> dict:
    PostDAO.delete(db, post_id)
    return {"code": 0, "msg": "deleted", "data": None}