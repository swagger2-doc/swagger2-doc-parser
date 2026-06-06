"""Dept service — business logic layer.
Calls DeptDao, never imports utils/db directly.
"""
from dao.dept_dao import DeptDao
from utils.response import success, error


def get_dept_tree():
    rows = DeptDao.select_tree()
    return success(rows)


def get_dept_detail(dept_id):
    row = DeptDao.select_by_id(dept_id)
    if not row:
        return error('not found', 404)
    return success(row)


def create_dept(data):
    DeptDao.insert(data)
    return success()