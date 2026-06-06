
const request = require('../../utils/request');


class 菜单管理 {

  static tree() {
    return request({
      url: `/api/menu/tree`,
      method: 'GET',
      
    })
  }
  static {id}(id, ) {
    return request({
      url: `/api/menu/${id}`,
      method: 'GET',
      
    })
  }
}

module.exports = new 菜单管理();