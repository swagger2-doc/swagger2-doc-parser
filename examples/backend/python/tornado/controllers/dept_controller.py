"""部门控制器 - 部门模块 CRUD 接口"""
from .base import BaseHandler
from services.dept_service import DeptService


class DeptListHandler(BaseHandler):
    async def get(self):
        self._write_json(DeptService.list())

    async def post(self):
        self._write_json(DeptService.create(self._json_body()))


class DeptDetailHandler(BaseHandler):
    async def get(self, dept_id):
        self._write_json(DeptService.get(int(dept_id)))

    async def put(self, dept_id):
        self._write_json(DeptService.update(int(dept_id), self._json_body()))

    async def delete(self, dept_id):
        self._write_json(DeptService.delete(int(dept_id)))