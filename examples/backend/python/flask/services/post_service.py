"""Post service — business logic layer.
Calls PostDao, never imports utils/db directly.
"""
from dao.post_dao import PostDao
from utils.response import success


def get_post_page():
    rows = PostDao.select_page()
    return success(rows)


def get_post_list():
    rows = PostDao.select_list()
    return success(rows)