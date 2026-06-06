"""User DAO — data access layer for sys_user table."""
from utils.db import query_all, query_one, execute
from models.user import User


class UserDAO:
    """Data access object for User, uses utils.db helpers."""

    @staticmethod
    def find_all() -> list:
        rows = query_all(
            "SELECT user_id, username, nickname, mobile, email, status, dept_id, create_time "
            "FROM sys_user WHERE del_flag=0"
        )
        return [User(**row) for row in rows]

    @staticmethod
    def find_by_id(user_id: int) -> User | None:
        row = query_one(
            "SELECT user_id, username, nickname, mobile, email, status, dept_id "
            "FROM sys_user WHERE user_id=%s AND del_flag=0",
            (user_id,),
        )
        return User(**row) if row else None

    @staticmethod
    def create(data: dict) -> int:
        return execute(
            "INSERT INTO sys_user(username, password, nickname, mobile, dept_id) "
            "VALUES(%s,%s,%s,%s,%s)",
            (
                data.get("username"),
                data.get("password"),
                data.get("nickname"),
                data.get("mobile"),
                data.get("deptId"),
            ),
        )
