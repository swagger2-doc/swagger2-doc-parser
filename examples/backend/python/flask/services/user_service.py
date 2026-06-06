"""User service — business logic layer.
Calls UserDao, never imports utils/db directly.
"""
from dao.user_dao import UserDao
from utils.response import success, error


def get_user_page():
    rows = UserDao.select_page()
    return success(rows)


def get_user_list():
    rows = UserDao.select_list()
    return success(rows)


def get_user_detail(user_id):
    row = UserDao.select_by_id(user_id)
    if not row:
        return error('not found', 404)
    return success(row)


def create_user(data):
    UserDao.insert(data)
    return success(None, 'created')


def update_user(user_id, data):
    UserDao.update(user_id, data)
    return success(None, 'updated')


def delete_user(user_id):
    UserDao.delete_by_id(user_id)
    return success(None, 'deleted')
