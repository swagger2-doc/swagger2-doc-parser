"""Tornado 控制器基类 - 提供 JSON 响应和参数解析等通用方法"""
import json
import tornado.web


class BaseHandler(tornado.web.RequestHandler):

    def _json_body(self):
        if not self.request.body:
            return {}
        return json.loads(self.request.body)

    def _write_json(self, obj):
        self.set_header("Content-Type", "application/json; charset=utf-8")
        self.write(json.dumps(obj, ensure_ascii=False, default=str))