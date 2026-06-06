"""Dept DAO — database access layer for sys_dept."""
from typing import Optional, List
from sqlalchemy.orm import Session
from models.models import SysDept


class DeptDAO:

    @staticmethod
    def get_tree(db: Session) -> List[SysDept]:
        return db.query(SysDept).filter(SysDept.del_flag == 0).order_by(SysDept.sort_order).all()

    @staticmethod
    def get_by_id(db: Session, dept_id: int) -> Optional[SysDept]:
        return db.query(SysDept).filter(
            SysDept.dept_id == dept_id, SysDept.del_flag == 0
        ).first()

    @staticmethod
    def create(db: Session, data: dict) -> SysDept:
        dept = SysDept(name=data['name'], parent_id=data.get('parentId'), sort_order=data.get('sortOrder', 0))
        db.add(dept)
        db.commit()
        db.refresh(dept)
        return dept

    @staticmethod
    def update(db: Session, dept: SysDept, data: dict) -> SysDept:
        for key, val in data.items():
            setattr(dept, key, val)
        db.commit()
        return dept

    @staticmethod
    def delete(db: Session, dept_id: int) -> None:
        row = db.query(SysDept).filter(SysDept.dept_id == dept_id).first()
        if row:
            row.del_flag = 1
            db.commit()