
const request = require('../../utils/request');


class 部门管理 {

  static tree() {
    return request({
      url: `/api/dept/tree`,
      method: 'GET',
      
    })
  }
  static {id}(id, ) {
    return request({
      url: `/api/dept/${id}`,
      method: 'GET',
      
    })
  }
  static {id}(id, ) {
    return request({
      url: `/api/dept/${id}`,
      method: 'DELETE',
      
    })
  }
  static dept(data,) {
    return request({
      url: `/api/dept`,
      method: 'POST',
      data,
    })
  }
}

module.exports = new 部门管理();