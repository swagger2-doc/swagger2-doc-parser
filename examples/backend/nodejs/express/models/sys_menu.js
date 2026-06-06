/**
 * SysMenu Model - 菜单表
 */
module.exports = (sequelize, DataTypes) => {
  return sequelize.define('SysMenu', {
    menu_id: {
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
    path: {
      type: DataTypes.STRING(255),
      allowNull: true,
    },
    component: {
      type: DataTypes.STRING(255),
      allowNull: true,
    },
    icon: {
      type: DataTypes.STRING(64),
      allowNull: true,
    },
    sort_order: {
      type: DataTypes.INTEGER,
      defaultValue: 0,
    },
    type: {
      type: DataTypes.TINYINT,
      defaultValue: 0,
    },
    permission: {
      type: DataTypes.STRING(128),
      allowNull: true,
    },
    status: {
      type: DataTypes.TINYINT,
      defaultValue: 1,
    },
    visible: {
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
    tableName: 'sys_menu',
    timestamps: false,
  });
};