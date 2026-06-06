"""User controller"""
from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from utils.db import get_db
from schemas.request.user_req import UserCreate, UserUpdate
from services.user_service import UserService

router = APIRouter(prefix="/api/v1/user", tags=["UserController"])


@router.get("/page", response_model=dict)
def user_page(db: Session = Depends(get_db)):
    return UserService.get_page(db)


@router.get("/list", response_model=dict)
def user_list(db: Session = Depends(get_db)):
    return UserService.get_list(db)


@router.get("/{user_id}", response_model=dict)
def user_detail(user_id: int, db: Session = Depends(get_db)):
    return UserService.get_detail(db, user_id)


@router.post("", response_model=dict)
def user_create(body: UserCreate, db: Session = Depends(get_db)):
    return UserService.create(db, body)


@router.put("/{user_id}", response_model=dict)
def user_update(user_id: int, body: UserUpdate, db: Session = Depends(get_db)):
    return UserService.update(db, user_id, body)


@router.delete("/{user_id}", response_model=dict)
def user_delete(user_id: int, db: Session = Depends(get_db)):
    return UserService.delete(db, user_id)