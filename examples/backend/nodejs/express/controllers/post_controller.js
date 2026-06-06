/**
 * Post Controller - 岗位控制器
 */
const PostService = require('../services/post_service');
const postReq = require('../schemas/request/post_req');
const Response = require('../schemas/response/response');

class PostController {
  static async getPage(req, res) {
    try {
      const result = await PostService.getPage();
      res.json(result);
    } catch (e) {
      res.status(500).json(Response.error(e.message));
    }
  }

  static async getList(req, res) {
    try {
      const result = await PostService.getList();
      res.json(result);
    } catch (e) {
      res.status(500).json(Response.error(e.message));
    }
  }
}

module.exports = PostController;