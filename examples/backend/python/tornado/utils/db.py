"""Database connection — PyMySQL (MySQL / swagger2_doc).
Provides get_db(), query_all(), query_one(), execute() for all service layers.
"""
import os
import pymysql
from pymysql.cursors import DictCursor

DB_CONFIG = {
    'host': os.environ.get('MYSQL_HOST', '127.0.0.1'),
    'port': int(os.environ.get('MYSQL_PORT', 3306)),
    'user': os.environ.get('MYSQL_USER', 'root'),
    'password': os.environ.get('MYSQL_PASSWORD', 'password'),
    'database': os.environ.get('MYSQL_DATABASE', 'swagger2_doc'),
    'charset': 'utf8mb4',
}


def get_connection():
    return pymysql.connect(**DB_CONFIG, cursorclass=DictCursor)


def query_all(sql, params=None):
    """Execute SELECT and return all matching rows as list of dicts."""
    conn = get_connection()
    try:
        with conn.cursor() as cursor:
            cursor.execute(sql, params or ())
            return cursor.fetchall()
    finally:
        conn.close()


def query_one(sql, params=None):
    """Execute SELECT and return a single row as dict, or None."""
    conn = get_connection()
    try:
        with conn.cursor() as cursor:
            cursor.execute(sql, params or ())
            return cursor.fetchone()
    finally:
        conn.close()


def execute(sql, params=None):
    """Execute INSERT/UPDATE/DELETE and commit."""
    conn = get_connection()
    try:
        with conn.cursor() as cursor:
            affected = cursor.execute(sql, params or ())
            conn.commit()
            return affected
    finally:
        conn.close()