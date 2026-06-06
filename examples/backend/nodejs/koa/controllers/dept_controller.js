/**
 * Dept Controller - 部门控制器
 */
const DeptService = require('../services/dept_service');
const deptReq = require('../schemas/request/dept_req');
const Response = require('../schemas/response/response');

class DeptController {
  static async getTree(req, res) {
    try {
      const result = await DeptService.getTree();
      res.json(result);
    } catch (e) {
      res.status(500).json(Response.error(e.message));
    }
  }

  static async getDetail(req, res) {
    try {
      const result = await DeptService.getDetail(req.params.id);
      res.json(result);
    } catch (e) {
      res.status(500).json(Response.error(e.message));
    }
  }

  static async create(req, res) {
    try {
      const errors = deptReq.validateCreate(req.body);
      if (errors.length) return res.status(400).json(Response.error(errors.join('; '), 400));
      const result = await DeptService.create(req.body);
      res.json(result);
    } catch (e) {
      res.status(500).json(Response.error(e.message));
    }
  }
}

module.exports = DeptController;