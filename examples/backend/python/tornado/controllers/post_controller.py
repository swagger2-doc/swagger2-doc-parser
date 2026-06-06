"""岗位控制器 - 岗位模块 CRUD 接口"""
from .base import BaseHandler
from services.post_service import PostService


class PostListHandler(BaseHandler):
    async def get(self):
        page = int(self.get_argument("page", 1))
        size = int(self.get_argument("size", 10))
        self._write_json(PostService.list(page, size))

    async def post(self):
        self._write_json(PostService.create(self._json_body()))


class PostDetailHandler(BaseHandler):
    async def get(self, post_id):
        self._write_json(PostService.get(int(post_id)))

    async def put(self, post_id):
        self._write_json(PostService.update(int(post_id), self._json_body()))

    async def delete(self, post_id):
        self._write_json(PostService.delete(int(post_id)))