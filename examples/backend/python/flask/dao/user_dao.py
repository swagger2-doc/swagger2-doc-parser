"""User DAO — database access layer for sys_user table.
This is the ONLY layer that imports utils/db.
"""
from utils.db import query_all, query_one, execute


class UserDao:
    """Data access object for sys_user."""

    @staticmethod
    def select_page():
        """Return paginated user list (all active users)."""
        return query_all(
            "SELECT user_id, username, nickname, mobile, email, status, dept_id, create_time "
            "FROM sys_user WHERE del_flag=0")

    @staticmethod
    def select_list():
        """Return all active users (same as page for now)."""
        return UserDao.select_page()

    @staticmethod
    def select_by_id(user_id: int):
        """Return a single user by primary key, or None."""
        return query_one(
            "SELECT user_id, username, nickname, mobile, email, status, dept_id "
            "FROM sys_user WHERE user_id=%s AND del_flag=0", (user_id,))

    @staticmethod
    def insert(data: dict):
        """Insert a new user row."""
        execute(
            "INSERT INTO sys_user(username, password, nickname, mobile, dept_id) "
            "VALUES(%s,%s,%s,%s,%s)",
            (data.get('username'), data.get('password'),
             data.get('nickname'), data.get('mobile'), data.get('deptId')))

    @staticmethod
    def update(user_id: int, data: dict):
        """Update an existing user row."""
        execute(
            "UPDATE sys_user SET nickname=%s, mobile=%s, email=%s, status=%s "
            "WHERE user_id=%s AND del_flag=0",
            (data.get('nickname'), data.get('mobile'),
             data.get('email'), data.get('status'), user_id))

    @staticmethod
    def delete_by_id(user_id: int):
        """Soft-delete a user by setting del_flag=1."""
        execute("UPDATE sys_user SET del_flag=1 WHERE user_id=%s", (user_id,))
