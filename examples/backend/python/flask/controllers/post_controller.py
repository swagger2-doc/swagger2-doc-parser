"""Post routes — 岗位接口"""
from flask import Blueprint
from flasgger import swag_from
from services.post_service import get_post_page, get_post_list

bp = Blueprint('post', __name__, url_prefix='/api/v1/post')


@bp.route('/page', methods=['GET'])
@swag_from({
    'tags': ['PostController'],
    'summary': '岗位分页',
    'responses': {'200': {'description': 'OK'}}
})
def post_page():
    return get_post_page()


@bp.route('/list', methods=['GET'])
@swag_from({
    'tags': ['PostController'],
    'summary': '岗位列表',
    'responses': {'200': {'description': 'OK'}}
})
def post_list():
    return get_post_list()