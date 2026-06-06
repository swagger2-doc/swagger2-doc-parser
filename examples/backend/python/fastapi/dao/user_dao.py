"""User DAO — database access layer for sys_user."""
from typing import Optional, List, Dict
from sqlalchemy.orm import Session
from models.models import SysUser


class UserDAO:

    @staticmethod
    def get_page(db: Session) -> List[SysUser]:
        return db.query(SysUser).filter(SysUser.del_flag == 0).all()

    @staticmethod
    def get_list(db: Session) -> List[SysUser]:
        return db.query(SysUser).filter(SysUser.del_flag == 0).all()

    @staticmethod
    def get_by_id(db: Session, user_id: int) -> Optional[SysUser]:
        return db.query(SysUser).filter(
            SysUser.user_id == user_id, SysUser.del_flag == 0
        ).first()

    @staticmethod
    def create(db: Session, data: Dict) -> SysUser:
        user = SysUser(
            username=data['username'], password=data['password'],
            nickname=data.get('nickname'), mobile=data.get('mobile'),
            dept_id=data.get('deptId'),
        )
        db.add(user)
        db.commit()
        db.refresh(user)
        return user

    @staticmethod
    def update(db: Session, user: SysUser, data: Dict) -> SysUser:
        for key, val in data.items():
            setattr(user, key, val)
        db.commit()
        return user

    @staticmethod
    def delete(db: Session, user_id: int) -> None:
        row = db.query(SysUser).filter(SysUser.user_id == user_id).first()
        if row:
            row.del_flag = 1
            db.commit()