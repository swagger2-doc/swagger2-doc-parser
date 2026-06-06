/**
 * SysDept Model - 部门表
 */
module.exports = (sequelize, DataTypes) => {
  return sequelize.define('SysDept', {
    dept_id: {
      type: DataTypes.BIGINT,
      primaryKey: true,
      autoIncrement: true,
    },
    name: {
      type: DataTypes.STRING(64),
      allowNull: false,
    },
    parent_id: {
      type: DataTypes.BIGINT,
      defaultValue: 0,
    },
    sort_order: {
      type: DataTypes.INTEGER,
      defaultValue: 0,
    },
    leader: {
      type: DataTypes.STRING(64),
      allowNull: true,
    },
    phone: {
      type: DataTypes.STRING(20),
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
    tableName: 'sys_dept',
    timestamps: false,
  });
};