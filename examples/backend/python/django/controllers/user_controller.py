"""User controller — route definitions."""
import json
from django.views import View
from services.user_service import UserService
from schemas.response.response import success, error


class UserListView(View):
    """GET /api/v1/user/list"""

    def get(self, request):
        user_list = UserService.get_list()
        return success([u.__dict__ for u in user_list])


class UserDetailView(View):
    """GET /api/v1/user/<user_id>"""

    def get(self, request, user_id):
        user = UserService.get_detail(user_id)
        if user is None:
            return error("user not found", 404)
        return success(user.__dict__)


class UserCreateView(View):
    """POST /api/v1/user"""

    def post(self, request):
        data = json.loads(request.body)
        UserService.create(data)
        return success(None, "created")
