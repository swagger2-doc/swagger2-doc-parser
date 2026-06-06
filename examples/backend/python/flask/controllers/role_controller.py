"""Role routes — 角色接口"""
from flask import Blueprint, request
from flasgger import swag_from
from services.role_service import (
    get_role_page, get_role_list, get_role_detail,
    create_role, update_role, delete_role,
)

bp = Blueprint('role', __name__, url_prefix='/api/v1/role')


@bp.route('/page', methods=['GET'])
@swag_from({
    'tags': ['RoleController'],
    'summary': '角色分页',
    'responses': {'200': {'description': 'OK'}}
})
def role_page():
    return get_role_page()


@bp.route('/list', methods=['GET'])
@swag_from({
    'tags': ['RoleController'],
    'summary': '角色列表',
    'responses': {'200': {'description': 'OK'}}
})
def role_list():
    return get_role_list()


@bp.route('/<int:role_id>', methods=['GET'])
@swag_from({
    'tags': ['RoleController'],
    'summary': '角色详情',
    'parameters': [{'name': 'role_id', 'in': 'path', 'type': 'integer', 'required': True}],
    'responses': {'200': {'description': 'OK'}}
})
def role_get(role_id):
    return get_role_detail(role_id)


@bp.route('', methods=['POST'])
@swag_from({
    'tags': ['RoleController'],
    'summary': '新增角色',
    'responses': {'200': {'description': 'OK'}}
})
def role_create_route():
    data = request.get_json()
    return create_role(data)


@bp.route('/<int:role_id>', methods=['PUT'])
@swag_from({
    'tags': ['RoleController'],
    'summary': '更新角色',
    'parameters': [{'name': 'role_id', 'in': 'path', 'type': 'integer', 'required': True}],
    'responses': {'200': {'description': 'OK'}}
})
def role_update_route(role_id):
    data = request.get_json()
    return update_role(role_id, data)


@bp.route('/<int:role_id>', methods=['DELETE'])
@swag_from({
    'tags': ['RoleController'],
    'summary': '删除角色',
    'parameters': [{'name': 'role_id', 'in': 'path', 'type': 'integer', 'required': True}],
    'responses': {'200': {'description': 'OK'}}
})
def role_delete_route(role_id):
    return delete_role(role_id)