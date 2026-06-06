"""Role DAO — data access layer for sys_role table."""
from utils.db import query_all, query_one, execute
from models.role import Role


class RoleDAO:
    """Data access object for Role, uses utils.db helpers."""

    @staticmethod
    def find_all() -> list:
        rows = query_all(
            "SELECT role_id, role_name, role_key, status, create_time "
            "FROM sys_role WHERE del_flag=0"
        )
        return [Role(**row) for row in rows]

    @staticmethod
    def find_by_id(role_id: int) -> Role | None:
        row = query_one(
            "SELECT role_id, role_name, role_key, status "
            "FROM sys_role WHERE role_id=%s AND del_flag=0",
            (role_id,),
        )
        return Role(**row) if row else None

    @staticmethod
    def create(data: dict) -> int:
        return execute(
            "INSERT INTO sys_role(role_name, role_key, status) VALUES(%s,%s,%s)",
            (
                data.get("roleName"),
                data.get("roleKey"),
                data.get("status", 0),
            ),
        )
