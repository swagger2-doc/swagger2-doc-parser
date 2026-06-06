"""Menu DAO — database access layer for sys_menu table."""
from utils.db import query_all, query_one, execute


class MenuDAO:

    @staticmethod
    def find_all():
        return query_all("SELECT * FROM sys_menu ORDER BY order_num")

    @staticmethod
    def find_by_id(menu_id: int):
        return query_one("SELECT * FROM sys_menu WHERE id = %s", (menu_id,))

    @staticmethod
    def create(data: dict):
        sql = "INSERT INTO sys_menu (menu_name, parent_id, order_num, path, component, perms, icon, status) VALUES (%s,%s,%s,%s,%s,%s,%s,%s)"
        execute(sql, (data.get("menu_name"), data.get("parent_id", 0), data.get("order_num", 0),
                       data.get("path"), data.get("component"), data.get("perms"),
                       data.get("icon"), data.get("status", 1)))

    @staticmethod
    def update(menu_id: int, data: dict):
        fields = []
        params = []
        for k in ("menu_name", "parent_id", "order_num", "path", "component", "perms", "icon", "status"):
            if k in data:
                fields.append(f"{k} = %s")
                params.append(data[k])
        if not fields:
            return
        params.append(menu_id)
        execute(f"UPDATE sys_menu SET {', '.join(fields)} WHERE id = %s", params)

    @staticmethod
    def delete(menu_id: int):
        execute("DELETE FROM sys_menu WHERE id = %s", (menu_id,))
