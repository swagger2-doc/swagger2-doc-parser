"""用户控制器 - 用户模块 CRUD 接口"""
from .base import BaseHandler
from services.user_service import UserService


class UserListHandler(BaseHandler):
    async def get(self):
        dept_id = self.get_argument("dept_id", None)
        page = int(self.get_argument("page", 1))
        size = int(self.get_argument("size", 10))
        self._write_json(UserService.list(dept_id, page, size))

    async def post(self):
        self._write_json(UserService.create(self._json_body()))


class UserDetailHandler(BaseHandler):
    async def get(self, user_id):
        self._write_json(UserService.get(int(user_id)))

    async def put(self, user_id):
        self._write_json(UserService.update(int(user_id), self._json_body()))

    async def delete(self, user_id):
        self._write_json(UserService.delete(int(user_id)))