"""Menu DAO — database access layer for sys_menu."""
from typing import Optional, List, Dict
from sqlalchemy.orm import Session
from models.models import SysMenu


class MenuDAO:

    @staticmethod
    def get_tree(db: Session) -> List[SysMenu]:
        return db.query(SysMenu).filter(SysMenu.del_flag == 0).order_by(SysMenu.sort_order).all()

    @staticmethod
    def get_by_id(db: Session, menu_id: int) -> Optional[SysMenu]:
        return db.query(SysMenu).filter(
            SysMenu.menu_id == menu_id, SysMenu.del_flag == 0
        ).first()

    @staticmethod
    def create(db: Session, data: Dict) -> SysMenu:
        menu = SysMenu(
            name=data['name'], parent_id=data.get('parentId'),
            path=data.get('path'), icon=data.get('icon'),
            sort_order=data.get('sortOrder', 0), type=data.get('type'),
            permission=data.get('permission'),
        )
        db.add(menu)
        db.commit()
        db.refresh(menu)
        return menu

    @staticmethod
    def update(db: Session, menu: SysMenu, data: dict) -> SysMenu:
        for key, val in data.items():
            setattr(menu, key, val)
        db.commit()
        return menu

    @staticmethod
    def delete(db: Session, menu_id: int) -> None:
        row = db.query(SysMenu).filter(SysMenu.menu_id == menu_id).first()
        if row:
            row.del_flag = 1
            db.commit()