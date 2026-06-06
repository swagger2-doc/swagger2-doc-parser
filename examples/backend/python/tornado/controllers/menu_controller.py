"""菜单控制器 - 菜单模块 CRUD 接口"""
from .base import BaseHandler
from services.menu_service import MenuService


class MenuListHandler(BaseHandler):
    async def get(self):
        self._write_json(MenuService.list())

    async def post(self):
        self._write_json(MenuService.create(self._json_body()))


class MenuDetailHandler(BaseHandler):
    async def get(self, menu_id):
        self._write_json(MenuService.get(int(menu_id)))

    async def put(self, menu_id):
        self._write_json(MenuService.update(int(menu_id), self._json_body()))

    async def delete(self, menu_id):
        self._write_json(MenuService.delete(int(menu_id)))