"""Standard HTTP response helpers."""
from django.http import JsonResponse


def success(data=None, msg="ok"):
    return JsonResponse({"code": 0, "msg": msg, "data": data})


def error(msg="error", code=1):
    return JsonResponse({"code": code, "msg": msg, "data": None})