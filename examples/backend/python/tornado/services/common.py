"""通用响应工具 - 统一返回格式"""


def ok(data=None, msg="success"):
    return {"code": 0, "msg": msg, "data": data}


def err(msg="error", data=None):
    return {"code": 1, "msg": msg, "data": data}