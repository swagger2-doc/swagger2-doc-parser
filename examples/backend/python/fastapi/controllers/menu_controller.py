"""Menu routes — route definitions only (no business logic)."""
from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from utils.db import get_db
from schemas.request.menu_req import MenuCreate
from services.menu_service import get_menu_tree, get_menu_detail, create_menu, update_menu, delete_menu

router = APIRouter(prefix="/api/v1/menu", tags=["MenuController"])


@router.get("/tree", response_model=dict)
def menu_tree(db: Session = Depends(get_db)):
    return get_menu_tree(db)


@router.get("/{menu_id}")
def menu_detail(menu_id: int, db: Session = Depends(get_db)):
    return get_menu_detail(db, menu_id)


@router.post("")
def menu_create(body: MenuCreate, db: Session = Depends(get_db)):
    return create_menu(db, body)


@router.put("/{menu_id}")
def menu_update(menu_id: int, body: MenuCreate, db: Session = Depends(get_db)):
    return update_menu(db, menu_id, body)


@router.delete("/{menu_id}")
def menu_delete(menu_id: int, db: Session = Depends(get_db)):
    return delete_menu(db, menu_id)
