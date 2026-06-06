"""Menu DAO — database access layer for sys_menu table."""
from utils.db import query_all, query_one


class MenuDao:
    """Data access object for sys_menu."""

    @staticmethod
    def select_tree():
        """Return all active menus ordered by sort_order."""
        return query_all(
            "SELECT menu_id, name, parent_id, path, icon, sort_order, type, permission "
            "FROM sys_menu WHERE del_flag=0 ORDER BY sort_order")

    @staticmethod
    def select_by_id(menu_id: int):
        """Return a single menu by primary key, or None."""
        return query_one(
            "SELECT menu_id, name, parent_id, path, icon, permission "
            "FROM sys_menu WHERE menu_id=%s", (menu_id,))
