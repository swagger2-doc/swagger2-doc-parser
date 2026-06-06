"""Role service — business logic layer.
Calls RoleDao, never imports utils/db directly.
"""
from dao.role_dao import RoleDao
from utils.response import success, error


def get_role_page():
    rows = RoleDao.select_page()
    return success(rows)


def get_role_list():
    rows = RoleDao.select_list()
    return success(rows)


def get_role_detail(role_id):
    row = RoleDao.select_by_id(role_id)
    if not row:
        return error('not found', 404)
    return success(row)


def create_role(data):
    RoleDao.insert(data)
    return success()


def update_role(role_id, data):
    RoleDao.update(role_id, data)
    return success()


def delete_role(role_id):
    RoleDao.delete_by_id(role_id)
    return success()