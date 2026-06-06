"""Menu routes — 菜单接口"""
from flask import Blueprint
from flasgger import swag_from
from services.menu_service import get_menu_tree, get_menu_detail

bp = Blueprint('menu', __name__, url_prefix='/api/v1/menu')


@bp.route('/tree', methods=['GET'])
@swag_from({
    'tags': ['MenuController'],
    'summary': '菜单树',
    'responses': {'200': {'description': 'OK'}}
})
def menu_tree():
    return get_menu_tree()


@bp.route('/<int:menu_id>', methods=['GET'])
@swag_from({
    'tags': ['MenuController'],
    'summary': '菜单详情',
    'parameters': [{'name': 'menu_id', 'in': 'path', 'type': 'integer', 'required': True}],
    'responses': {'200': {'description': 'OK'}}
})
def menu_get(menu_id):
    return get_menu_detail(menu_id)