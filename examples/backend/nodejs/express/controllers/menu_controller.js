/**
 * Menu Controller - 菜单控制器
 */
const MenuService = require('../services/menu_service');
const menuReq = require('../schemas/request/menu_req');
const Response = require('../schemas/response/response');

class MenuController {
  static async getTree(req, res) {
    try {
      const result = await MenuService.getTree();
      res.json(result);
    } catch (e) {
      res.status(500).json(Response.error(e.message));
    }
  }

  static async getDetail(req, res) {
    try {
      const result = await MenuService.getDetail(req.params.id);
      res.json(result);
    } catch (e) {
      res.status(500).json(Response.error(e.message));
    }
  }
}

module.exports = MenuController;