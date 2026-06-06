"""Menu service — business logic layer.
Calls MenuDao, never imports utils/db directly.
"""
from dao.menu_dao import MenuDao
from utils.response import success, error


def get_menu_tree():
    rows = MenuDao.select_tree()
    return success(rows)


def get_menu_detail(menu_id):
    row = MenuDao.select_by_id(menu_id)
    if not row:
        return error('not found', 404)
    return success(row)