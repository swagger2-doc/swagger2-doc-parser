#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Tornado 应用入口 - 支持 Swagger UI"""
import os
import json
from dotenv import load_dotenv

load_dotenv()

import tornado.ioloop
import tornado.web
from controllers.user_controller import UserListHandler, UserDetailHandler
from controllers.role_controller import RoleListHandler, RoleDetailHandler
from controllers.dept_controller import DeptListHandler, DeptDetailHandler
from controllers.menu_controller import MenuListHandler, MenuDetailHandler
from controllers.post_controller import PostListHandler, PostDetailHandler

PORT = int(os.environ.get("PORT", 8080))


# Swagger/OpenAPI schema definition
SWAGGER_SPEC = {
    "openapi": "3.0.3",
    "info": {
        "title": "swagger2-doc Tornado Example",
        "description": "Python Tornado 后端示例 - 自动生成 CRUD API 接口",
        "version": "1.0.0",
    },
    "servers": [{"url": "http://localhost:8080", "description": "Local server"}],
    "paths": {
        "/api/v1/user": {
            "get": {
                "tags": ["UserController"],
                "summary": "用户分页列表",
                "parameters": [
                    {"name": "page", "in": "query", "schema": {"type": "integer"}, "description": "页码"},
                    {"name": "size", "in": "query", "schema": {"type": "integer"}, "description": "每页条数"},
                    {"name": "dept_id", "in": "query", "schema": {"type": "integer"}, "description": "部门ID"},
                ],
                "responses": {"200": {"description": "OK"}},
            },
            "post": {
                "tags": ["UserController"],
                "summary": "新增用户",
                "requestBody": {"content": {"application/json": {"schema": {"type": "object"}}}},
                "responses": {"200": {"description": "OK"}},
            },
        },
        "/api/v1/user/{user_id}": {
            "get": {
                "tags": ["UserController"],
                "summary": "用户详情",
                "parameters": [{"name": "user_id", "in": "path", "required": True, "schema": {"type": "integer"}}],
                "responses": {"200": {"description": "OK"}},
            },
            "put": {
                "tags": ["UserController"],
                "summary": "更新用户",
                "parameters": [{"name": "user_id", "in": "path", "required": True, "schema": {"type": "integer"}}],
                "responses": {"200": {"description": "OK"}},
            },
            "delete": {
                "tags": ["UserController"],
                "summary": "删除用户",
                "parameters": [{"name": "user_id", "in": "path", "required": True, "schema": {"type": "integer"}}],
                "responses": {"200": {"description": "OK"}},
            },
        },
        "/api/v1/role": {
            "get": {
                "tags": ["RoleController"],
                "summary": "角色分页列表",
                "parameters": [
                    {"name": "page", "in": "query", "schema": {"type": "integer"}, "description": "页码"},
                    {"name": "size", "in": "query", "schema": {"type": "integer"}, "description": "每页条数"},
                ],
                "responses": {"200": {"description": "OK"}},
            },
            "post": {
                "tags": ["RoleController"],
                "summary": "新增角色",
                "requestBody": {"content": {"application/json": {"schema": {"type": "object"}}}},
                "responses": {"200": {"description": "OK"}},
            },
        },
        "/api/v1/role/{role_id}": {
            "get": {
                "tags": ["RoleController"],
                "summary": "角色详情",
                "parameters": [{"name": "role_id", "in": "path", "required": True, "schema": {"type": "integer"}}],
                "responses": {"200": {"description": "OK"}},
            },
            "put": {
                "tags": ["RoleController"],
                "summary": "更新角色",
                "parameters": [{"name": "role_id", "in": "path", "required": True, "schema": {"type": "integer"}}],
                "responses": {"200": {"description": "OK"}},
            },
            "delete": {
                "tags": ["RoleController"],
                "summary": "删除角色",
                "parameters": [{"name": "role_id", "in": "path", "required": True, "schema": {"type": "integer"}}],
                "responses": {"200": {"description": "OK"}},
            },
        },
        "/api/v1/dept": {
            "get": {
                "tags": ["DeptController"],
                "summary": "部门列表",
                "responses": {"200": {"description": "OK"}},
            },
            "post": {
                "tags": ["DeptController"],
                "summary": "新增部门",
                "requestBody": {"content": {"application/json": {"schema": {"type": "object"}}}},
                "responses": {"200": {"description": "OK"}},
            },
        },
        "/api/v1/dept/{dept_id}": {
            "get": {
                "tags": ["DeptController"],
                "summary": "部门详情",
                "parameters": [{"name": "dept_id", "in": "path", "required": True, "schema": {"type": "integer"}}],
                "responses": {"200": {"description": "OK"}},
            },
            "put": {
                "tags": ["DeptController"],
                "summary": "更新部门",
                "parameters": [{"name": "dept_id", "in": "path", "required": True, "schema": {"type": "integer"}}],
                "responses": {"200": {"description": "OK"}},
            },
            "delete": {
                "tags": ["DeptController"],
                "summary": "删除部门",
                "parameters": [{"name": "dept_id", "in": "path", "required": True, "schema": {"type": "integer"}}],
                "responses": {"200": {"description": "OK"}},
            },
        },
        "/api/v1/menu": {
            "get": {
                "tags": ["MenuController"],
                "summary": "菜单列表",
                "responses": {"200": {"description": "OK"}},
            },
            "post": {
                "tags": ["MenuController"],
                "summary": "新增菜单",
                "requestBody": {"content": {"application/json": {"schema": {"type": "object"}}}},
                "responses": {"200": {"description": "OK"}},
            },
        },
        "/api/v1/menu/{menu_id}": {
            "get": {
                "tags": ["MenuController"],
                "summary": "菜单详情",
                "parameters": [{"name": "menu_id", "in": "path", "required": True, "schema": {"type": "integer"}}],
                "responses": {"200": {"description": "OK"}},
            },
            "put": {
                "tags": ["MenuController"],
                "summary": "更新菜单",
                "parameters": [{"name": "menu_id", "in": "path", "required": True, "schema": {"type": "integer"}}],
                "responses": {"200": {"description": "OK"}},
            },
            "delete": {
                "tags": ["MenuController"],
                "summary": "删除菜单",
                "parameters": [{"name": "menu_id", "in": "path", "required": True, "schema": {"type": "integer"}}],
                "responses": {"200": {"description": "OK"}},
            },
        },
        "/api/v1/post": {
            "get": {
                "tags": ["PostController"],
                "summary": "岗位分页列表",
                "parameters": [
                    {"name": "page", "in": "query", "schema": {"type": "integer"}, "description": "页码"},
                    {"name": "size", "in": "query", "schema": {"type": "integer"}, "description": "每页条数"},
                ],
                "responses": {"200": {"description": "OK"}},
            },
            "post": {
                "tags": ["PostController"],
                "summary": "新增岗位",
                "requestBody": {"content": {"application/json": {"schema": {"type": "object"}}}},
                "responses": {"200": {"description": "OK"}},
            },
        },
        "/api/v1/post/{post_id}": {
            "get": {
                "tags": ["PostController"],
                "summary": "岗位详情",
                "parameters": [{"name": "post_id", "in": "path", "required": True, "schema": {"type": "integer"}}],
                "responses": {"200": {"description": "OK"}},
            },
            "put": {
                "tags": ["PostController"],
                "summary": "更新岗位",
                "parameters": [{"name": "post_id", "in": "path", "required": True, "schema": {"type": "integer"}}],
                "responses": {"200": {"description": "OK"}},
            },
            "delete": {
                "tags": ["PostController"],
                "summary": "删除岗位",
                "parameters": [{"name": "post_id", "in": "path", "required": True, "schema": {"type": "integer"}}],
                "responses": {"200": {"description": "OK"}},
            },
        },
    },
}


class SwaggerSpecHandler(tornado.web.RequestHandler):
    """Serve OpenAPI 3.0 spec as JSON"""

    def get(self):
        self.set_header("Content-Type", "application/json")
        self.set_header("Access-Control-Allow-Origin", "*")
        self.write(json.dumps(SWAGGER_SPEC, indent=2, ensure_ascii=False))


class SwaggerUIHandler(tornado.web.RequestHandler):
    """Serve Swagger UI HTML page"""

    def get(self):
        self.set_header("Content-Type", "text/html; charset=utf-8")
        html = """<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>swagger2-doc Tornado Example - Swagger UI</title>
  <link rel="stylesheet" href="https://unpkg.com/swagger-ui-dist@5/swagger-ui.css" />
</head>
<body>
  <div id="swagger-ui"></div>
  <script src="https://unpkg.com/swagger-ui-dist@5/swagger-ui-bundle.js" crossorigin></script>
  <script>
    SwaggerUIBundle({
      url: "/api/v1/api-docs.json",
      dom_id: "#swagger-ui",
      presets: [SwaggerUIBundle.presets.apis],
      layout: "BaseLayout",
    });
  </script>
</body>
</html>"""
        self.write(html)


class ReDocUIHandler(tornado.web.RequestHandler):
    """Serve ReDoc HTML page"""

    def get(self):
        self.set_header("Content-Type", "text/html; charset=utf-8")
        html = """<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8"/>
  <title>swagger2-doc Tornado Example - ReDoc</title>
  <meta name="viewport" content="width=device-width, initial-scale=1"/>
  <link rel="stylesheet" href="https://fonts.googleapis.com/css?family=Roboto:300,400,700|Roboto+Mono">
  <style>body { margin: 0; padding: 0; }</style>
</head>
<body>
  <div id="redoc-container"></div>
  <script src="https://cdn.redoc.ly/redoc/latest/bundles/redoc.standalone.js"></script>
  <script>
    Redoc.init("/api/v1/api-docs.json", {}, document.getElementById("redoc-container"));
  </script>
</body>
</html>"""
        self.write(html)


def make_app():
    return tornado.web.Application([
        # User
        (r"/api/v1/user/?$", UserListHandler),
        (r"/api/v1/user/(\d+)/?$", UserDetailHandler),
        # Role
        (r"/api/v1/role/?$", RoleListHandler),
        (r"/api/v1/role/(\d+)/?$", RoleDetailHandler),
        # Dept
        (r"/api/v1/dept/?$", DeptListHandler),
        (r"/api/v1/dept/(\d+)/?$", DeptDetailHandler),
        # Menu
        (r"/api/v1/menu/?$", MenuListHandler),
        (r"/api/v1/menu/(\d+)/?$", MenuDetailHandler),
        # Post
        (r"/api/v1/post/?$", PostListHandler),
        (r"/api/v1/post/(\d+)/?$", PostDetailHandler),
        # Swagger
        (r"/api/v1/api-docs.json", SwaggerSpecHandler),
        (r"/swagger-ui/?$", SwaggerUIHandler),
        (r"/redoc/?$", ReDocUIHandler),
    ])


if __name__ == "__main__":
    app = make_app()
    app.listen(PORT)
    print(f"[Tornado] Server running on http://127.0.0.1:{PORT}")
    print(f"[Tornado] Swagger UI: http://127.0.0.1:{PORT}/swagger-ui")
    print(f"[Tornado] OpenAPI JSON: http://127.0.0.1:{PORT}/api/v1/api-docs.json")
    tornado.ioloop.IOLoop.current().start()