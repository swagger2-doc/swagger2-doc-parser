/**
 * User DAO - 用户数据访问层
 */
const { SysUser } = require('../models');

class UserDAO {
  static async getPage() {
    return SysUser.findAll({
      attributes: ['user_id', 'username', 'nickname', 'mobile', 'email', 'status', 'dept_id', 'create_time'],
      where: { del_flag: 0 },
    });
  }

  static async getList() {
    return UserDAO.getPage();
  }

  static async getById(userId) {
    return SysUser.findOne({
      attributes: ['user_id', 'username', 'nickname', 'mobile', 'email', 'status', 'dept_id'],
      where: { user_id: userId, del_flag: 0 },
    });
  }

  static async create(data) {
    return SysUser.create({
      username: data.username,
      password: data.password,
      nickname: data.nickname || null,
      mobile: data.mobile || null,
      dept_id: data.deptId || null,
    });
  }

  static async update(userId, data) {
    const updateData = {};
    if (data.nickname !== undefined) updateData.nickname = data.nickname;
    if (data.mobile !== undefined) updateData.mobile = data.mobile;
    if (data.email !== undefined) updateData.email = data.email;
    if (data.status !== undefined) updateData.status = data.status;
    return SysUser.update(updateData, { where: { user_id: userId, del_flag: 0 } });
  }

  static async delete(userId) {
    return SysUser.update({ del_flag: 1 }, { where: { user_id: userId } });
  }
}

module.exports = UserDAO;