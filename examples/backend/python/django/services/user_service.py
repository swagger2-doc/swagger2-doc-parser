"""User service — business logic layer."""
from dao.user_dao import UserDAO
from schemas.request.user_req import UserSchema, UserCreateSchema


class UserService:
    """Service class calling DAO, never importing utils.db directly."""

    @staticmethod
    def get_list() -> list:
        users = UserDAO.find_all()
        return [UserSchema(**u.__dict__) for u in users]

    @staticmethod
    def get_detail(user_id: int) -> UserSchema | None:
        user = UserDAO.find_by_id(user_id)
        return UserSchema(**user.__dict__) if user else None

    @staticmethod
    def create(data: dict) -> int:
        schema = UserCreateSchema(**data)
        return UserDAO.create({
            "username": schema.username,
            "password": schema.password,
            "nickname": schema.nickname,
            "mobile": schema.mobile,
            "deptId": schema.dept_id,
        })