/**
 * Role Controller - 角色控制器
 */
const RoleService = require('../services/role_service');
const roleReq = require('../schemas/request/role_req');
const Response = require('../schemas/response/response');

class RoleController {
  static async getPage(req, res) {
    try {
      const result = await RoleService.getPage();
      res.json(result);
    } catch (e) {
      res.status(500).json(Response.error(e.message));
    }
  }

  static async getList(req, res) {
    try {
      const result = await RoleService.getList();
      res.json(result);
    } catch (e) {
      res.status(500).json(Response.error(e.message));
    }
  }

  static async getDetail(req, res) {
    try {
      const result = await RoleService.getDetail(req.params.id);
      res.json(result);
    } catch (e) {
      res.status(500).json(Response.error(e.message));
    }
  }

  static async create(req, res) {
    try {
      const errors = roleReq.validateCreate(req.body);
      if (errors.length) return res.status(400).json(Response.error(errors.join('; '), 400));
      const result = await RoleService.create(req.body);
      res.json(result);
    } catch (e) {
      res.status(500).json(Response.error(e.message));
    }
  }

  static async update(req, res) {
    try {
      const errors = roleReq.validateUpdate(req.body);
      if (errors.length) return res.status(400).json(Response.error(errors.join('; '), 400));
      const result = await RoleService.update(req.body.roleId || req.params.id, req.body);
      res.json(result);
    } catch (e) {
      res.status(500).json(Response.error(e.message));
    }
  }

  static async delete(req, res) {
    try {
      const result = await RoleService.delete(req.params.id);
      res.json(result);
    } catch (e) {
      res.status(500).json(Response.error(e.message));
    }
  }
}

module.exports = RoleController;