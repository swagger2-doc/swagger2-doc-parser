"""角色模块业务逻辑"""
from dao.role_dao import RoleDAO
from .common import ok, err


class RoleService:

    @staticmethod
    def list(page=1, size=10):
        rows = RoleDAO.find_all(page, size)
        total = RoleDAO.count()
        return ok({"list": rows, "total": total, "page": page, "size": size})

    @staticmethod
    def get(role_id):
        row = RoleDAO.find_by_id(role_id)
        return ok(row) if row else err("角色不存在")

    @staticmethod
    def create(data):
        RoleDAO.create(data)
        return ok(msg="创建成功")

    @staticmethod
    def update(role_id, data):
        RoleDAO.update(role_id, data)
        return ok(msg="更新成功")

    @staticmethod
    def delete(role_id):
        RoleDAO.delete(role_id)
        return ok(msg="删除成功")
