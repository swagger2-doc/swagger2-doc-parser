"""Post DAO — database access layer for sys_post table."""
from utils.db import query_all


class PostDao:
    """Data access object for sys_post."""

    @staticmethod
    def select_page():
        """Return paginated post list."""
        return query_all(
            "SELECT post_id, post_name, post_code, post_sort "
            "FROM sys_post WHERE del_flag=0")

    @staticmethod
    def select_list():
        """Return all active posts."""
        return PostDao.select_page()
