
const request = require('../../utils/request');


class 角色管理 {

  static page(page, size, ) {
    return request({
      url: `/api/role/page?${param.name}=${page || '' }&${param.name}=${size || '' }`,
      method: 'GET',
      
    })
  }
  static {id}(id, ) {
    return request({
      url: `/api/role/${id}`,
      method: 'GET',
      
    })
  }
  static {id}(id, ) {
    return request({
      url: `/api/role/${id}`,
      method: 'DELETE',
      
    })
  }
  static role(data,) {
    return request({
      url: `/api/role`,
      method: 'POST',
      data,
    })
  }
  static role(data,) {
    return request({
      url: `/api/role`,
      method: 'PUT',
      data,
    })
  }
  static list() {
    return request({
      url: `/api/role/list`,
      method: 'GET',
      
    })
  }
}

module.exports = new 角色管理();