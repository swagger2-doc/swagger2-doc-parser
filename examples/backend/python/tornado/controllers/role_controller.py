"""角色控制器 - 角色模块 CRUD 接口"""
from .base import BaseHandler
from services.role_service import RoleService


class RoleListHandler(BaseHandler):
    async def get(self):
        page = int(self.get_argument("page", 1))
        size = int(self.get_argument("size", 10))
        self._write_json(RoleService.list(page, size))

    async def post(self):
        self._write_json(RoleService.create(self._json_body()))


class RoleDetailHandler(BaseHandler):
    async def get(self, role_id):
        self._write_json(RoleService.get(int(role_id)))

    async def put(self, role_id):
        self._write_json(RoleService.update(int(role_id), self._json_body()))

    async def delete(self, role_id):
        self._write_json(RoleService.delete(int(role_id)))