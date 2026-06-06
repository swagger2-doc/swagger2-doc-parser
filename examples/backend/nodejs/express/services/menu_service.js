/**
 * Menu Service - 菜单业务逻辑层
 */
const MenuDAO = require('../dao/menu_dao');
const Response = require('../schemas/response/response');

class MenuService {
  static async getTree() {
    const rows = await MenuDAO.getTree();
    return Response.success(rows);
  }

  static async getDetail(menuId) {
    const row = await MenuDAO.getById(menuId);
    if (!row) return Response.notFound();
    return Response.success(row);
  }
}

module.exports = MenuService;