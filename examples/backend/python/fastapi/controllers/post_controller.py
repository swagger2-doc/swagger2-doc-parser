"""Post routes — route definitions only (no business logic)."""
from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from utils.db import get_db
from schemas.request.post_req import PostCreate, PostUpdate
from services.post_service import get_post_page, get_post_list, get_post_detail, create_post, update_post, delete_post

router = APIRouter(prefix="/api/v1/post", tags=["PostController"])


@router.get("/page")
def post_page(db: Session = Depends(get_db)):
    return get_post_page(db)


@router.get("/list")
def post_list(db: Session = Depends(get_db)):
    return get_post_list(db)


@router.get("/{post_id}")
def post_detail(post_id: int, db: Session = Depends(get_db)):
    return get_post_detail(db, post_id)


@router.post("")
def post_create(body: PostCreate, db: Session = Depends(get_db)):
    return create_post(db, body)


@router.put("/{post_id}")
def post_update(post_id: int, body: PostUpdate, db: Session = Depends(get_db)):
    return update_post(db, post_id, body)


@router.delete("/{post_id}")
def post_delete(post_id: int, db: Session = Depends(get_db)):
    return delete_post(db, post_id)