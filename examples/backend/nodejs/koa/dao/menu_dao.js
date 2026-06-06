/**
 * Menu DAO - 菜单数据访问层
 */
const { SysMenu } = require('../models');

class MenuDAO {
  static async getTree() {
    return SysMenu.findAll({
      attributes: ['menu_id', 'name', 'parent_id', 'path', 'icon', 'sort_order', 'type', 'permission'],
      where: { del_flag: 0 },
      order: [['sort_order', 'ASC']],
    });
  }

  static async getById(menuId) {
    return SysMenu.findOne({
      attributes: ['menu_id', 'name', 'parent_id', 'path', 'icon', 'permission'],
      where: { menu_id: menuId },
    });
  }
}

module.exports = MenuDAO;