/**
 * SysRole Model - 角色表
 */
module.exports = (sequelize, DataTypes) => {
  return sequelize.define('SysRole', {
    role_id: {
      type: DataTypes.BIGINT,
      primaryKey: true,
      autoIncrement: true,
    },
    role_name: {
      type: DataTypes.STRING(64),
      allowNull: false,
    },
    role_code: {
      type: DataTypes.STRING(64),
      allowNull: false,
      unique: true,
    },
    role_desc: {
      type: DataTypes.STRING(255),
      allowNull: true,
    },
    status: {
      type: DataTypes.TINYINT,
      defaultValue: 1,
    },
    create_by: {
      type: DataTypes.STRING(64),
      allowNull: true,
    },
    create_time: {
      type: DataTypes.DATE,
      defaultValue: DataTypes.NOW,
    },
    update_by: {
      type: DataTypes.STRING(64),
      allowNull: true,
    },
    update_time: {
      type: DataTypes.DATE,
      defaultValue: DataTypes.NOW,
    },
    del_flag: {
      type: DataTypes.TINYINT,
      defaultValue: 0,
    },
  }, {
    tableName: 'sys_role',
    timestamps: false,
    indexes: [{ unique: true, fields: ['role_code'] }],
  });
};