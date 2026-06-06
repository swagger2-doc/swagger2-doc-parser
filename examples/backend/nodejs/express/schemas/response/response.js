/**
 * 统一响应格式
 */
class Response {
  static success(data = null, msg = 'ok') {
    return { code: 0, msg, data };
  }

  static created(msg = 'created') {
    return { code: 0, msg, data: null };
  }

  static updated(msg = 'updated') {
    return { code: 0, msg, data: null };
  }

  static deleted(msg = 'deleted') {
    return { code: 0, msg, data: null };
  }

  static notFound(msg = 'not found') {
    return { code: 404, msg, data: null };
  }

  static error(msg = 'internal error', code = 500) {
    return { code, msg, data: null };
  }
}

module.exports = Response;