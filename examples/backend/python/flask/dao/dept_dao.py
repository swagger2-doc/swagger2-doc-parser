"""Dept DAO — database access layer for sys_dept table."""
from utils.db import query_all, query_one, execute


class DeptDao:
    """Data access object for sys_dept."""

    @staticmethod
    def select_tree():
        """Return all active departments ordered by sort_order."""
        return query_all(
            "SELECT dept_id, name, parent_id, sort_order "
            "FROM sys_dept WHERE del_flag=0 ORDER BY sort_order")

    @staticmethod
    def select_by_id(dept_id: int):
        """Return a single department by primary key, or None."""
        return query_one(
            "SELECT dept_id, name, parent_id FROM sys_dept WHERE dept_id=%s", (dept_id,))

    @staticmethod
    def insert(data: dict):
        """Insert a new department row."""
        execute(
            "INSERT INTO sys_dept(name, parent_id, sort_order) VALUES(%s,%s,%s)",
            (data.get('name'), data.get('parentId'), data.get('sortOrder', 0)))
