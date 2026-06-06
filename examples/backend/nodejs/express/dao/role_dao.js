/**
 * Role DAO - 角色数据访问层
 */
const { SysRole } = require('../models');

class RoleDAO {
  static async getPage() {
    return SysRole.findAll({
      attributes: ['role_id', 'role_name', 'role_code', 'role_desc', 'status', 'create_time'],
      where: { del_flag: 0 },
    });
  }

  static async getById(roleId) {
    return SysRole.findOne({
      attributes: ['role_id', 'role_name', 'role_code', 'role_desc'],
      where: { role_id: roleId },
    });
  }

  static async create(data) {
    return SysRole.create({
      role_name: data.roleName,
      role_code: data.roleCode,
      role_desc: data.roleDesc || null,
    });
  }

  static async update(roleId, data) {
    const updateData = {};
    if (data.roleName !== undefined) updateData.role_name = data.roleName;
    if (data.roleCode !== undefined) updateData.role_code = data.roleCode;
    if (data.roleDesc !== undefined) updateData.role_desc = data.roleDesc;
    return SysRole.update(updateData, { where: { role_id: roleId } });
  }

  static async delete(roleId) {
    return SysRole.update({ del_flag: 1 }, { where: { role_id: roleId } });
  }
}

module.exports = RoleDAO;