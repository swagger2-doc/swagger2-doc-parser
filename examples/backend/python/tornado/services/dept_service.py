"""部门模块业务逻辑"""
from dao.dept_dao import DeptDAO
from .common import ok, err


class DeptService:

    @staticmethod
    def list():
        rows = DeptDAO.find_all()
        return ok(rows)

    @staticmethod
    def get(dept_id):
        row = DeptDAO.find_by_id(dept_id)
        return ok(row) if row else err("部门不存在")

    @staticmethod
    def create(data):
        DeptDAO.create(data)
        return ok(msg="创建成功")

    @staticmethod
    def update(dept_id, data):
        DeptDAO.update(dept_id, data)
        return ok(msg="更新成功")

    @staticmethod
    def delete(dept_id):
        DeptDAO.delete(dept_id)
        return ok(msg="删除成功")
