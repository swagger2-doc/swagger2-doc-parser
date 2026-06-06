/**
 * 模型加载器 - 自动加载所有模型并建立关联
 */
const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const SysUser = require('./sys_user')(sequelize, DataTypes);
const SysRole = require('./sys_role')(sequelize, DataTypes);
const SysDept = require('./sys_dept')(sequelize, DataTypes);
const SysMenu = require('./sys_menu')(sequelize, DataTypes);
const SysPost = require('./sys_post')(sequelize, DataTypes);

// 模型关联关系
SysUser.belongsTo(SysDept, { foreignKey: 'dept_id', as: 'dept' });
SysDept.hasMany(SysUser, { foreignKey: 'dept_id', as: 'users' });

module.exports = {
  Sequelize: require('sequelize'),
  sequelize,
  SysUser,
  SysRole,
  SysDept,
  SysMenu,
  SysPost,
};