"""Role DAO — database access layer for sys_role table."""
from utils.db import query_all, query_one, execute


class RoleDAO:

    @staticmethod
    def find_all(page=1, size=10):
        rows = query_all("SELECT * FROM sys_role LIMIT %s OFFSET %s", (size, (page - 1) * size))
        return rows

    @staticmethod
    def count():
        row = query_one("SELECT COUNT(1) AS total FROM sys_role")
        return row["total"] if row else 0

    @staticmethod
    def find_by_id(role_id: int):
        return query_one("SELECT * FROM sys_role WHERE id = %s", (role_id,))

    @staticmethod
    def create(data: dict):
        sql = "INSERT INTO sys_role (role_name, role_code, status) VALUES (%s,%s,%s)"
        execute(sql, (data.get("role_name"), data.get("role_code"), data.get("status", 1)))

    @staticmethod
    def update(role_id: int, data: dict):
        fields = []
        params = []
        for k in ("role_name", "role_code", "status"):
            if k in data:
                fields.append(f"{k} = %s")
                params.append(data[k])
        if not fields:
            return
        params.append(role_id)
        execute(f"UPDATE sys_role SET {', '.join(fields)} WHERE id = %s", params)

    @staticmethod
    def delete(role_id: int):
        execute("DELETE FROM sys_role WHERE id = %s", (role_id,))
