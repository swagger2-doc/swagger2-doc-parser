/**
 * SysPost Model - 岗位表
 */
module.exports = (sequelize, DataTypes) => {
  return sequelize.define('SysPost', {
    post_id: {
      type: DataTypes.BIGINT,
      primaryKey: true,
      autoIncrement: true,
    },
    post_name: {
      type: DataTypes.STRING(64),
      allowNull: false,
    },
    post_code: {
      type: DataTypes.STRING(64),
      allowNull: false,
    },
    post_sort: {
      type: DataTypes.INTEGER,
      defaultValue: 0,
    },
    status: {
      type: DataTypes.TINYINT,
      defaultValue: 1,
    },
    remark: {
      type: DataTypes.STRING(255),
      allowNull: true,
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
    tableName: 'sys_post',
    timestamps: false,
  });
};