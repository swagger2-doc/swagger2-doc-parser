"""Post DAO — database access layer for sys_post table."""
from utils.db import query_all, query_one, execute


class PostDAO:

    @staticmethod
    def find_all(page=1, size=10):
        return query_all("SELECT * FROM sys_post LIMIT %s OFFSET %s", (size, (page - 1) * size))

    @staticmethod
    def count():
        row = query_one("SELECT COUNT(1) AS total FROM sys_post")
        return row["total"] if row else 0

    @staticmethod
    def find_by_id(post_id: int):
        return query_one("SELECT * FROM sys_post WHERE id = %s", (post_id,))

    @staticmethod
    def create(data: dict):
        sql = "INSERT INTO sys_post (post_name, post_code, sort, status) VALUES (%s,%s,%s,%s)"
        execute(sql, (data.get("post_name"), data.get("post_code"),
                       data.get("sort", 0), data.get("status", 1)))

    @staticmethod
    def update(post_id: int, data: dict):
        fields = []
        params = []
        for k in ("post_name", "post_code", "sort", "status"):
            if k in data:
                fields.append(f"{k} = %s")
                params.append(data[k])
        if not fields:
            return
        params.append(post_id)
        execute(f"UPDATE sys_post SET {', '.join(fields)} WHERE id = %s", params)

    @staticmethod
    def delete(post_id: int):
        execute("DELETE FROM sys_post WHERE id = %s", (post_id,))
