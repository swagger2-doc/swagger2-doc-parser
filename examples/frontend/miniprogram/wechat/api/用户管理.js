
const request = require('../../utils/request');


class 用户管理 {

  static page(page, size, ) {
    return request({
      url: `/api/user/page?${param.name}=${page || '' }&${param.name}=${size || '' }`,
      method: 'GET',
      
    })
  }
  static {id}(id, ) {
    return request({
      url: `/api/user/${id}`,
      method: 'GET',
      
    })
  }
  static {id}(id, ) {
    return request({
      url: `/api/user/${id}`,
      method: 'DELETE',
      
    })
  }
  static user(data,) {
    return request({
      url: `/api/user`,
      method: 'POST',
      data,
    })
  }
  static user(data,) {
    return request({
      url: `/api/user`,
      method: 'PUT',
      data,
    })
  }
}

module.exports = new 用户管理();