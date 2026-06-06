"""User DAO — database access layer for sys_user table.
This is the ONLY layer that imports utils/db.
"""
from utils.db import query_all, query_one, execute


class UserDAO:

    @staticmethod
    def find_all(dept_id=None, page=1, size=10):
        sql = "SELECT * FROM sys_user"
        params = []
        conditions = []
        if dept_id:
            conditions.append("dept_id = %s")
            params.append(dept_id)
        if conditions:
            sql += " WHERE " + " AND ".join(conditions)
        sql += " LIMIT %s OFFSET %s"
        params.extend([size, (page - 1) * size])
        return query_all(sql, params)

    @staticmethod
    def count(dept_id=None):
        sql = "SELECT COUNT(1) AS total FROM sys_user"
        params = []
        if dept_id:
            sql += " WHERE dept_id = %s"
            params.append(dept_id)
        row = query_one(sql, params)
        return row["total"] if row else 0

    @staticmethod
    def find_by_id(user_id: int):
        return query_one("SELECT * FROM sys_user WHERE id = %s", (user_id,))

    @staticmethod
    def create(data: dict):
        sql = "INSERT INTO sys_user (username, password, nickname, email, phone, dept_id, status) VALUES (%s,%s,%s,%s,%s,%s,%s)"
        execute(sql, (data.get("username"), data.get("password"), data.get("nickname"),
                       data.get("email"), data.get("phone"), data.get("dept_id"),
                       data.get("status", 1)))

    @staticmethod
    def update(user_id: int, data: dict):
        fields = []
        params = []
        for k in ("username", "password", "nickname", "email", "phone", "dept_id", "status"):
            if k in data:
                fields.append(f"{k} = %s")
                params.append(data[k])
        if not fields:
            return
        params.append(user_id)
        execute(f"UPDATE sys_user SET {', '.join(fields)} WHERE id = %s", params)

    @staticmethod
    def delete(user_id: int):
        execute("DELETE FROM sys_user WHERE id = %s", (user_id,))
