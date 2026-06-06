"""User routes — 用户接口"""
from flask import Blueprint, request
from flasgger import swag_from
from services.user_service import (
    success, get_user_page, get_user_list, get_user_detail,
    create_user, update_user, delete_user,
)

bp = Blueprint('user', __name__, url_prefix='/api/v1/user')


@bp.route('/page', methods=['GET'])
@swag_from({
    'tags': ['UserController'],
    'summary': '用户分页',
    'responses': {'200': {'description': 'OK'}}
})
def user_page():
    return get_user_page()


@bp.route('/list', methods=['GET'])
@swag_from({
    'tags': ['UserController'],
    'summary': '用户列表',
    'responses': {'200': {'description': 'OK'}}
})
def user_list():
    return get_user_list()


@bp.route('/<int:user_id>', methods=['GET'])
@swag_from({
    'tags': ['UserController'],
    'summary': '用户详情',
    'parameters': [{'name': 'user_id', 'in': 'path', 'type': 'integer', 'required': True}],
    'responses': {'200': {'description': 'OK'}}
})
def user_get(user_id):
    return get_user_detail(user_id)


@bp.route('', methods=['POST'])
@swag_from({
    'tags': ['UserController'],
    'summary': '新增用户',
    'responses': {'200': {'description': 'OK'}}
})
def user_create_route():
    data = request.get_json()
    return create_user(data)


@bp.route('/<int:user_id>', methods=['PUT'])
@swag_from({
    'tags': ['UserController'],
    'summary': '更新用户',
    'parameters': [{'name': 'user_id', 'in': 'path', 'type': 'integer', 'required': True}],
    'responses': {'200': {'description': 'OK'}}
})
def user_update_route(user_id):
    data = request.get_json()
    return update_user(user_id, data)


@bp.route('/<int:user_id>', methods=['DELETE'])
@swag_from({
    'tags': ['UserController'],
    'summary': '删除用户',
    'parameters': [{'name': 'user_id', 'in': 'path', 'type': 'integer', 'required': True}],
    'responses': {'200': {'description': 'OK'}}
})
def user_delete_route(user_id):
    return delete_user(user_id)