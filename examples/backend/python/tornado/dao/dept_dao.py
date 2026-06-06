"""Dept DAO — database access layer for sys_dept table."""
from utils.db import query_all, query_one, execute


class DeptDAO:

    @staticmethod
    def find_all():
        return query_all("SELECT * FROM sys_dept ORDER BY order_num")

    @staticmethod
    def find_by_id(dept_id: int):
        return query_one("SELECT * FROM sys_dept WHERE id = %s", (dept_id,))

    @staticmethod
    def create(data: dict):
        sql = "INSERT INTO sys_dept (dept_name, parent_id, order_num, status) VALUES (%s,%s,%s,%s)"
        execute(sql, (data.get("dept_name"), data.get("parent_id", 0),
                       data.get("order_num", 0), data.get("status", 1)))

    @staticmethod
    def update(dept_id: int, data: dict):
        fields = []
        params = []
        for k in ("dept_name", "parent_id", "order_num", "status"):
            if k in data:
                fields.append(f"{k} = %s")
                params.append(data[k])
        if not fields:
            return
        params.append(dept_id)
        execute(f"UPDATE sys_dept SET {', '.join(fields)} WHERE id = %s", params)

    @staticmethod
    def delete(dept_id: int):
        execute("DELETE FROM sys_dept WHERE id = %s", (dept_id,))
