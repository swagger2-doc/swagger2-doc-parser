/**
 * User Service - 用户业务逻辑层
 */
const UserDAO = require('../dao/user_dao');
const Response = require('../schemas/response/response');

class UserService {
  static async getPage() {
    const rows = await UserDAO.getPage();
    return Response.success(rows);
  }

  static async getList() {
    const rows = await UserDAO.getList();
    return Response.success(rows);
  }

  static async getDetail(userId) {
    const row = await UserDAO.getById(userId);
    if (!row) return Response.notFound();
    return Response.success(row);
  }

  static async create(data) {
    await UserDAO.create(data);
    return Response.created();
  }

  static async update(userId, data) {
    await UserDAO.update(userId, data);
    return Response.updated();
  }

  static async delete(userId) {
    await UserDAO.delete(userId);
    return Response.deleted();
  }
}

module.exports = UserService;