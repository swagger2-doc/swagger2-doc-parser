
const request = require('../../utils/request');


class UserController {

  static page() {
    return request({
      url: `/api/user/page`,
      method: 'GET',
      
    })
  }
  static list() {
    return request({
      url: `/api/user/list`,
      method: 'GET',
      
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

module.exports = new UserController();