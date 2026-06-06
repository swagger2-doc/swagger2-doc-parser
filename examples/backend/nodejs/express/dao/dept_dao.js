/**
 * Dept DAO - 部门数据访问层
 */
const { SysDept } = require('../models');

class DeptDAO {
  static async getTree() {
    return SysDept.findAll({
      attributes: ['dept_id', 'name', 'parent_id', 'sort_order'],
      where: { del_flag: 0 },
      order: [['sort_order', 'ASC']],
    });
  }

  static async getById(deptId) {
    return SysDept.findOne({
      attributes: ['dept_id', 'name', 'parent_id'],
      where: { dept_id: deptId },
    });
  }

  static async create(data) {
    return SysDept.create({
      name: data.name,
      parent_id: data.parentId || 0,
      sort_order: data.sortOrder || 0,
    });
  }
}

module.exports = DeptDAO;