/**
 * User Controller - 用户控制器
 */
const UserService = require('../services/user_service');
const userReq = require('../schemas/request/user_req');
const Response = require('../schemas/response/response');

class UserController {
  static async getPage(req, res) {
    try {
      const result = await UserService.getPage();
      res.json(result);
    } catch (e) {
      res.status(500).json(Response.error(e.message));
    }
  }

  static async getList(req, res) {
    try {
      const result = await UserService.getList();
      res.json(result);
    } catch (e) {
      res.status(500).json(Response.error(e.message));
    }
  }

  static async getDetail(req, res) {
    try {
      const result = await UserService.getDetail(req.params.id);
      res.json(result);
    } catch (e) {
      res.status(500).json(Response.error(e.message));
    }
  }

  static async create(req, res) {
    try {
      const errors = userReq.validateCreate(req.body);
      if (errors.length) return res.status(400).json(Response.error(errors.join('; '), 400));
      const result = await UserService.create(req.body);
      res.json(result);
    } catch (e) {
      res.status(500).json(Response.error(e.message));
    }
  }

  static async update(req, res) {
    try {
      const errors = userReq.validateUpdate(req.body);
      if (errors.length) return res.status(400).json(Response.error(errors.join('; '), 400));
      const result = await UserService.update(req.body.userId || req.params.id, req.body);
      res.json(result);
    } catch (e) {
      res.status(500).json(Response.error(e.message));
    }
  }

  static async delete(req, res) {
    try {
      const result = await UserService.delete(req.params.id);
      res.json(result);
    } catch (e) {
      res.status(500).json(Response.error(e.message));
    }
  }
}

module.exports = UserController;