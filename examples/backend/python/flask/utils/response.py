"""Shared response helpers — unified {code, msg, data} format."""
from flask import jsonify


def success(data=None, msg='ok'):
    return jsonify({'code': 0, 'msg': msg, 'data': data})


def error(msg='error', code=500):
    return jsonify({'code': code, 'msg': msg}), code