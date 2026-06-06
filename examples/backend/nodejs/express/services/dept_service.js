/**
 * Dept Service - 部门业务逻辑层
 */
const DeptDAO = require('../dao/dept_dao');
const Response = require('../schemas/response/response');

class DeptService {
  static async getTree() {
    const rows = await DeptDAO.getTree();
    return Response.success(rows);
  }

  static async getDetail(deptId) {
    const row = await DeptDAO.getById(deptId);
    if (!row) return Response.notFound();
    return Response.success(row);
  }

  static async create(data) {
    await DeptDAO.create(data);
    return Response.created();
  }
}

module.exports = DeptService;