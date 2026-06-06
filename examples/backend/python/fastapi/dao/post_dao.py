"""Post DAO — database access layer for sys_post."""
from typing import Optional, List
from sqlalchemy.orm import Session
from models.models import SysPost


class PostDAO:

    @staticmethod
    def get_page(db: Session) -> List[SysPost]:
        return db.query(SysPost).filter(SysPost.del_flag == 0).all()

    @staticmethod
    def get_list(db: Session) -> List[SysPost]:
        return db.query(SysPost).filter(SysPost.del_flag == 0).all()

    @staticmethod
    def get_by_id(db: Session, post_id: int) -> Optional[SysPost]:
        return db.query(SysPost).filter(
            SysPost.post_id == post_id, SysPost.del_flag == 0
        ).first()

    @staticmethod
    def create(db: Session, data: dict) -> SysPost:
        post = SysPost(post_name=data['postName'], post_code=data['postCode'], post_sort=data.get('postSort', 0))
        db.add(post)
        db.commit()
        db.refresh(post)
        return post

    @staticmethod
    def update(db: Session, post: SysPost, data: dict) -> SysPost:
        for key, val in data.items():
            setattr(post, key, val)
        db.commit()
        return post

    @staticmethod
    def delete(db: Session, post_id: int) -> None:
        row = db.query(SysPost).filter(SysPost.post_id == post_id).first()
        if row:
            row.del_flag = 1
            db.commit()