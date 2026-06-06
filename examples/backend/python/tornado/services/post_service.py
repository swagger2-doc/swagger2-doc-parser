"""岗位模块业务逻辑"""
from dao.post_dao import PostDAO
from .common import ok, err


class PostService:

    @staticmethod
    def list(page=1, size=10):
        rows = PostDAO.find_all(page, size)
        total = PostDAO.count()
        return ok({"list": rows, "total": total, "page": page, "size": size})

    @staticmethod
    def get(post_id):
        row = PostDAO.find_by_id(post_id)
        return ok(row) if row else err("岗位不存在")

    @staticmethod
    def create(data):
        PostDAO.create(data)
        return ok(msg="创建成功")

    @staticmethod
    def update(post_id, data):
        PostDAO.update(post_id, data)
        return ok(msg="更新成功")

    @staticmethod
    def delete(post_id):
        PostDAO.delete(post_id)
        return ok(msg="删除成功")
