"""用户模块业务逻辑"""
from dao.user_dao import UserDAO
from .common import ok, err


class UserService:

    @staticmethod
    def list(dept_id=None, page=1, size=10):
        rows = UserDAO.find_all(dept_id, page, size)
        total = UserDAO.count(dept_id)
        return ok({"list": rows, "total": total, "page": page, "size": size})

    @staticmethod
    def get(user_id):
        row = UserDAO.find_by_id(user_id)
        return ok(row) if row else err("用户不存在")

    @staticmethod
    def create(data):
        UserDAO.create(data)
        return ok(msg="创建成功")

    @staticmethod
    def update(user_id, data):
        UserDAO.update(user_id, data)
        return ok(msg="更新成功")

    @staticmethod
    def delete(user_id):
        UserDAO.delete(user_id)
        return ok(msg="删除成功")
