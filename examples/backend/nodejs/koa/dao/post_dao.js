/**
 * Post DAO - 岗位数据访问层
 */
const { SysPost } = require('../models');

class PostDAO {
  static async getPage() {
    return SysPost.findAll({
      attributes: ['post_id', 'post_name', 'post_code', 'post_sort'],
      where: { del_flag: 0 },
    });
  }

  static async getList() {
    return PostDAO.getPage();
  }
}

module.exports = PostDAO;