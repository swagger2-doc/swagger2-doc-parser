"""Role DAO — database access layer for sys_role."""
from typing import Optional, List
from sqlalchemy.orm import Session
from models.models import SysRole


class RoleDAO:

    @staticmethod
    def get_page(db: Session) -> List[SysRole]:
        return db.query(SysRole).filter(SysRole.del_flag == 0).all()

    @staticmethod
    def get_list(db: Session) -> List[SysRole]:
        return db.query(SysRole).filter(SysRole.del_flag == 0).all()

    @staticmethod
    def get_by_id(db: Session, role_id: int) -> Optional[SysRole]:
        return db.query(SysRole).filter(
            SysRole.role_id == role_id, SysRole.del_flag == 0
        ).first()

    @staticmethod
    def create(db: Session, data: dict) -> SysRole:
        role = SysRole(role_name=data['roleName'], role_code=data['roleCode'], role_desc=data.get('roleDesc'))
        db.add(role)
        db.commit()
        db.refresh(role)
        return role

    @staticmethod
    def update(db: Session, role: SysRole, data: dict) -> SysRole:
        for key, val in data.items():
            setattr(role, key, val)
        db.commit()
        return role

    @staticmethod
    def delete(db: Session, role_id: int) -> None:
        row = db.query(SysRole).filter(SysRole.role_id == role_id).first()
        if row:
            row.del_flag = 1
            db.commit()