"""FastAPI swagger2-doc example — 5 modules (User / Role / Dept / Menu / Post) CRUD."""
import os
from dotenv import load_dotenv

load_dotenv()

from fastapi import FastAPI
from controllers.user_controller import router as user_router
from controllers.role_controller import router as role_router
from controllers.dept_controller import router as dept_router
from controllers.menu_controller import router as menu_router
from controllers.post_controller import router as post_router

app = FastAPI(
    title="swagger2-doc FastAPI Example",
    description="Python FastAPI 后端示例 - 自动生成 CRUD API 接口",
    version="1.0.0",
    docs_url="/swagger-ui",
    redoc_url="/redoc",
    openapi_url="/api/v1/api-docs.json",
    openapi_tags=[
        {"name": "UserController", "description": "用户管理"},
        {"name": "RoleController", "description": "角色管理"},
        {"name": "DeptController", "description": "部门管理"},
        {"name": "MenuController", "description": "菜单管理"},
        {"name": "PostController", "description": "岗位管理"},
    ],
)

app.include_router(user_router)
app.include_router(role_router)
app.include_router(dept_router)
app.include_router(menu_router)
app.include_router(post_router)

if __name__ == "__main__":
    import uvicorn
    print("FastAPI Server running on http://0.0.0.0:8080")
    print("Swagger UI: http://0.0.0.0:8080/swagger-ui")
    print("ReDoc: http://0.0.0.0:8080/redoc")
    print("OpenAPI JSON: http://0.0.0.0:8080/api/v1/api-docs.json")
    uvicorn.run("app:app", host="0.0.0.0", port=8080, reload=True)