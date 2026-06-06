"""Dept routes — 部门接口"""
from flask import Blueprint, request
from flasgger import swag_from
from services.dept_service import get_dept_tree, get_dept_detail, create_dept

bp = Blueprint('dept', __name__, url_prefix='/api/v1/dept')


@bp.route('/tree', methods=['GET'])
@swag_from({
    'tags': ['DeptController'],
    'summary': '部门树',
    'responses': {'200': {'description': 'OK'}}
})
def dept_tree():
    return get_dept_tree()


@bp.route('/<int:dept_id>', methods=['GET'])
@swag_from({
    'tags': ['DeptController'],
    'summary': '部门详情',
    'parameters': [{'name': 'dept_id', 'in': 'path', 'type': 'integer', 'required': True}],
    'responses': {'200': {'description': 'OK'}}
})
def dept_get(dept_id):
    return get_dept_detail(dept_id)


@bp.route('', methods=['POST'])
@swag_from({
    'tags': ['DeptController'],
    'summary': '新增部门',
    'responses': {'200': {'description': 'OK'}}
})
def dept_create_route():
    data = request.get_json()
    return create_dept(data)