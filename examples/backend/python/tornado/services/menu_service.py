"""菜单模块业务逻辑"""
from dao.menu_dao import MenuDAO
from .common import ok, err


class MenuService:

    @staticmethod
    def list():
        rows = MenuDAO.find_all()
        return ok(rows)

    @staticmethod
    def get(menu_id):
        row = MenuDAO.find_by_id(menu_id)
        return ok(row) if row else err("菜单不存在")

    @staticmethod
    def create(data):
        MenuDAO.create(data)
        return ok(msg="创建成功")

    @staticmethod
    def update(menu_id, data):
        MenuDAO.update(menu_id, data)
        return ok(msg="更新成功")

    @staticmethod
    def delete(menu_id):
        MenuDAO.delete(menu_id)
        return ok(msg="删除成功")
