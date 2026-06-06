
const request = require('../../utils/request');


class RoleController {

  static page() {
    return request({
      url: `/api/role/page`,
      method: 'GET',
      
    })
  }
  static list() {
    return request({
      url: `/api/role/list`,
      method: 'GET',
      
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
}

module.exports = new RoleController();