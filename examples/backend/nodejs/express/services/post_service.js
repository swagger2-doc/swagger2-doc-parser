/**
 * Post Service - 岗位业务逻辑层
 */
const PostDAO = require('../dao/post_dao');
const Response = require('../schemas/response/response');

class PostService {
  static async getPage() {
    const rows = await PostDAO.getPage();
    return Response.success(rows);
  }

  static async getList() {
    const rows = await PostDAO.getList();
    return Response.success(rows);
  }
}

module.exports = PostService;