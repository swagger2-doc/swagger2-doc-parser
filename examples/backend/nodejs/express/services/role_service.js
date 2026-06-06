/**
 * Role Service - 角色业务逻辑层
 */
const RoleDAO = require('../dao/role_dao');
const Response = require('../schemas/response/response');

class RoleService {
  static async getPage() {
    const rows = await RoleDAO.getPage();
    return Response.success(rows);
  }

  static async getList() {
    const rows = await RoleDAO.getPage();
    return Response.success(rows);
  }

  static async getDetail(roleId) {
    const row = await RoleDAO.getById(roleId);
    if (!row) return Response.notFound();
    return Response.success(row);
  }

  static async create(data) {
    await RoleDAO.create(data);
    return Response.created();
  }

  static async update(roleId, data) {
    await RoleDAO.update(roleId, data);
    return Response.updated();
  }

  static async delete(roleId) {
    await RoleDAO.delete(roleId);
    return Response.deleted();
  }
}

module.exports = RoleService;