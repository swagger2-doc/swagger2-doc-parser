"""Role DAO — database access layer for sys_role table."""
from utils.db import query_all, query_one, execute


class RoleDao:
    """Data access object for sys_role."""

    @staticmethod
    def select_page():
        """Return paginated role list."""
        return query_all(
            "SELECT role_id, role_name, role_code, role_desc, status, create_time "
            "FROM sys_role WHERE del_flag=0")

    @staticmethod
    def select_list():
        """Return all active roles."""
        return RoleDao.select_page()

    @staticmethod
    def select_by_id(role_id: int):
        """Return a single role by primary key, or None."""
        return query_one(
            "SELECT role_id, role_name, role_code, role_desc "
            "FROM sys_role WHERE role_id=%s", (role_id,))

    @staticmethod
    def insert(data: dict):
        """Insert a new role row."""
        execute(
            "INSERT INTO sys_role(role_name, role_code, role_desc) VALUES(%s,%s,%s)",
            (data.get('roleName'), data.get('roleCode'), data.get('roleDesc')))

    @staticmethod
    def update(role_id: int, data: dict):
        """Update an existing role row."""
        execute(
            "UPDATE sys_role SET role_name=%s, role_code=%s, role_desc=%s WHERE role_id=%s",
            (data.get('roleName'), data.get('roleCode'), data.get('roleDesc'), role_id))

    @staticmethod
    def delete_by_id(role_id: int):
        """Soft-delete a role by setting del_flag=1."""
        execute("UPDATE sys_role SET del_flag=1 WHERE role_id=%s", (role_id,))
